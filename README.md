# GraphQL Learning App

A full-stack GraphQL app covering the main concepts — queries, mutations, subscriptions, types, fragments, and more. Built with Apollo Server, React, and Tailwind CSS.

**[Live Demo →](https://graph-ql-learning-hub.vercel.app/)**

![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Apollo](https://img.shields.io/badge/Apollo%20GraphQL-311C87?style=for-the-badge&logo=apollo-graphql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

## What's covered

- **Queries** — arguments, variables, filtering, nested data
- **Mutations** — create, update, delete with input types
- **Subscriptions** — real-time updates over WebSocket
- **Types** — object types, scalars, non-null, lists
- **Enums** — `UserRole`, `PostStatus`
- **Interfaces** — `Node`, `Timestamped`
- **Unions** — `SearchResult = User | Post`
- **Input types** — structured mutation arguments
- **Fragments** — reusable field selections
- **Directives** — `@include`, `@skip`
- **Computed fields** — derived values in resolvers
- **Error handling** — errors with extension codes
- **Optimistic UI** — instant updates before server response
- **Cache management** — Apollo Client `InMemoryCache`

## Stack

**Backend** — Apollo Server v4, Express, graphql-ws, graphql-subscriptions

**Frontend** — React 18, Apollo Client, React Router, Tailwind CSS, Vite

**Infrastructure** — Docker, Docker Compose, Nginx

## Project structure

```
├── backend/
│   └── src/
│       ├── schema/typeDefs.ts      # GraphQL schema
│       ├── resolvers/index.ts      # All resolvers
│       ├── data/mockData.ts        # In-memory data store
│       ├── types.ts                # Shared TypeScript types
│       └── server.ts               # Server + WebSocket setup
│
├── frontend/
│   └── src/
│       ├── apollo/client.ts        # Apollo Client (HTTP + WS split link)
│       ├── graphql/                # queries.ts, mutations.ts, subscriptions.ts
│       ├── pages/                  # One page per concept area
│       ├── components/             # Shared UI components
│       └── types.ts                # Shared TypeScript types
│
└── docker-compose.yml
```

## Pages

| Route | What it shows |
|---|---|
| `/users` | Basic queries, nested data |
| `/posts` | Mutations, optimistic UI |
| `/posts/:id` | Nested queries + subscriptions |
| `/search` | Union types, inline fragments |
| `/stats` | Aggregations, computed fields |
| `/subscriptions` | Real-time dashboard |
| `/concepts` | Reference docs in the UI |

## Architecture

```
Browser (React + Apollo Client)
        │
        ├── HTTP (/graphql) ──────────────┐
        │                                 ▼
        └── WebSocket (/graphql) ──> Apollo Server (Express)
                                          │
                                     ┌────┴────┐
                                  Resolvers  PubSub
                                          │
                                     Mock Data Store
```

**Query flow:** component calls `useQuery` → Apollo checks cache → HTTP request → resolver → response updates cache → re-render.

**Subscription flow:** component calls `useSubscription` → WebSocket connection established → mutation fires `pubsub.publish()` → server pushes event → component updates.

## Schema overview

```graphql
# Interfaces
interface Node { id: ID! }
interface Timestamped { createdAt: String!, updatedAt: String! }

# Core types
type User implements Node & Timestamped
type Post implements Node & Timestamped
type Comment implements Node & Timestamped

# Enums
enum UserRole  { ADMIN USER MODERATOR GUEST }
enum PostStatus { DRAFT PUBLISHED ARCHIVED }

# Union
union SearchResult = User | Post
```

## API reference

### Queries
```graphql
users: [User!]!
user(id: ID!): User
posts(filter: PostFilterInput, sortOrder: SortOrder, limit: Int): [Post!]!
search(query: String!): [SearchResult!]!
stats: Stats!
```

### Mutations
```graphql
createUser(input: CreateUserInput!): User!
createPost(input: CreatePostInput!): Post!
updateUser(id: ID!, input: UpdateUserInput!): User!
deletePost(id: ID!): Boolean!
likePost(id: ID!): Post!
createComment(input: CreateCommentInput!): Comment!
```

### Subscriptions
```graphql
postCreated: Post!
postLiked: Post!
commentAdded(postId: ID!): Comment!
userUpdated: User!
```

## Example queries

**Nested query:**
```graphql
query {
  user(id: "1") {
    username
    email
    postCount
    posts {
      title
      likes
      status
    }
  }
}
```

**Union type with inline fragments:**
```graphql
query {
  search(query: "graphql") {
    ... on User  { __typename username email }
    ... on Post  { __typename title content }
  }
}
```

**Subscription:**
```graphql
subscription {
  postCreated {
    id
    title
    author { username }
  }
}
```

## Deployment

See [Quick Start.md](Quick%20Start.md) for local and Docker setup.

For production, the frontend goes to Vercel and the backend to Railway. Railway is required (not Vercel serverless) because subscriptions need a persistent WebSocket connection.

### 1. Deploy the backend to Railway

1. Go to [railway.app](https://railway.app) and create a new project from your GitHub repo
2. Set the **root directory** to `backend/`
3. Railway auto-detects Node.js and will run `npm start`
4. Once deployed, copy the public URL Railway assigns (e.g. `https://your-app.railway.app`)
5. Add this environment variable in Railway's **Variables** tab:

```
ALLOWED_ORIGINS = https://your-app.vercel.app
```

### 2. Deploy the frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and import the same GitHub repo
2. Vercel picks up `vercel.json` automatically — no build config needed
3. In the Vercel **Environment Variables** settings, add:

```
VITE_GRAPHQL_HTTP_URL = https://your-app.railway.app/graphql
VITE_GRAPHQL_WS_URL  = wss://your-app.railway.app/graphql
```

4. Deploy. The frontend will connect to the Railway backend for both queries and subscriptions.

> Replace `your-app.railway.app` and `your-app.vercel.app` with your actual domains from each platform.

## Resources

- [graphql.org/learn](https://graphql.org/learn/)
- [Apollo Client docs](https://www.apollographql.com/docs/react/)
- [Apollo Server docs](https://www.apollographql.com/docs/apollo-server/)

