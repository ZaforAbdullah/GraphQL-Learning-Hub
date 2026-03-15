import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { createServer } from 'http';
import express from 'express';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';
import { makeExecutableSchema } from '@graphql-tools/schema';
import cors from 'cors';
import bodyParser from 'body-parser';

import { typeDefs } from './schema/typeDefs';
import { resolvers } from './resolvers/index';
import type { GraphQLContext } from './types';

const schema = makeExecutableSchema({ typeDefs, resolvers });

const app = express();
const httpServer = createServer(app);

const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
const serverCleanup = useServer({ schema }, wsServer);

const server = new ApolloServer<GraphQLContext>({
  schema,
  introspection: process.env.NODE_ENV !== 'production',
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
  formatError: (formattedError) => {
    console.error('GraphQL Error:', formattedError.message);
    return formattedError;
  },
});

await server.start();

const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000'];

app.use(
  '/graphql',
  cors<cors.CorsRequest>({ origin: ALLOWED_ORIGINS, credentials: true }),
  bodyParser.json(),
  expressMiddleware(server, {
    context: async (): Promise<GraphQLContext> => ({}),
  })
);

// GraphiQL playground
app.get('/graphiql', (_req, res) => {
  res.send(`<!DOCTYPE html>
<html>
  <head>
    <title>GraphiQL</title>
    <link href="https://cdn.jsdelivr.net/npm/graphiql@3.3.2/graphiql.min.css" rel="stylesheet" />
    <style>body { margin: 0; height: 100vh; overflow: hidden; }</style>
  </head>
  <body>
    <div id="graphiql" style="height: 100vh;"></div>
    <script crossorigin src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
    <script crossorigin src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
    <script crossorigin src="https://cdn.jsdelivr.net/npm/graphiql@3.3.2/graphiql.min.js"></script>
    <script>
      const root = ReactDOM.createRoot(document.getElementById('graphiql'));
      root.render(
        React.createElement(GraphiQL, {
          fetcher: GraphiQL.createFetcher({
            url: '/graphql',
            subscriptionUrl: location.origin.replace('http', 'ws') + '/graphql',
          }),
          defaultEditorToolsVisibility: true,
        })
      );
    </script>
  </body>
</html>`);
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/', (_req, res) => {
  res.json({
    message: 'GraphQL Learning API',
    endpoints: {
      graphql: '/graphql',
      graphiql: '/graphiql',
      health: '/health',
    },
  });
});

const PORT = Number(process.env.PORT) || 4000;

httpServer.listen(PORT, () => {
  const publicUrl = process.env.PUBLIC_URL;

  if (publicUrl) {
    const wsUrl = publicUrl.replace(/^https/, 'wss').replace(/^http/, 'ws');
    console.log(`GraphQL server running (production, port ${PORT})`);
    console.log(`  HTTP:     ${publicUrl}/graphql`);
    console.log(`  WS:       ${wsUrl}/graphql`);
    console.log(`  GraphiQL: ${publicUrl}/graphiql`);
    console.log(`  Health:   ${publicUrl}/health`);
  } else {
    console.log(`GraphQL server running on port ${PORT}`);
    console.log(`  HTTP:     http://localhost:${PORT}/graphql`);
    console.log(`  WS:       ws://localhost:${PORT}/graphql`);
    console.log(`  GraphiQL: http://localhost:${PORT}/graphiql`);
    console.log(`  Health:   http://localhost:${PORT}/health`);
  }
});
