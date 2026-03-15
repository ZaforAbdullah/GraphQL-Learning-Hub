import { Link } from 'react-router-dom';

interface Feature {
  title: string;
  description: string;
  icon: string;
  path: string;
  concepts: string[];
}

const features: Feature[] = [
  {
    title: 'Queries',
    description: 'Fetch data with flexible queries',
    icon: '🔍',
    path: '/users',
    concepts: ['Simple queries', 'Nested queries', 'Arguments', 'Filtering'],
  },
  {
    title: 'Mutations',
    description: 'Create, update, and delete data',
    icon: '✏️',
    path: '/posts',
    concepts: ['Create', 'Update', 'Delete', 'Input types'],
  },
  {
    title: 'Subscriptions',
    description: 'Real-time updates via WebSocket',
    icon: '⚡',
    path: '/subscriptions',
    concepts: ['Real-time data', 'WebSocket', 'Live updates'],
  },
  {
    title: 'Search',
    description: 'Union types and complex queries',
    icon: '🔎',
    path: '/search',
    concepts: ['Unions', 'Polymorphic results', 'Type resolution'],
  },
  {
    title: 'Statistics',
    description: 'Aggregations and computed fields',
    icon: '📊',
    path: '/stats',
    concepts: ['Aggregations', 'Computed fields', 'Complex resolvers'],
  },
  {
    title: 'Concepts',
    description: 'All GraphQL concepts explained',
    icon: '📚',
    path: '/concepts',
    concepts: ['Types', 'Interfaces', 'Enums', 'Fragments'],
  },
];

function HomePage() {
  return (
    <div className="space-y-12 fade-in">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-gray-900">GraphQL Learning Platform</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A comprehensive demonstration of all GraphQL concepts including queries, mutations,
          subscriptions, types, interfaces, unions, fragments, and more.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="http://localhost:4000/graphiql"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open GraphiQL
          </a>
          <Link to="/concepts" className="btn-secondary">
            Learn Concepts
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Link
            key={index}
            to={feature.path}
            className="card p-6 hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-600 mb-4">{feature.description}</p>
            <div className="flex flex-wrap gap-2">
              {feature.concepts.map((concept, i) => (
                <span key={i} className="badge badge-info text-xs">
                  {concept}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <div className="card p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl mb-2">⚛️</div>
            <h3 className="font-semibold">React 18</h3>
            <p className="text-sm text-gray-600">Frontend Library</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="font-semibold">Apollo Client</h3>
            <p className="text-sm text-gray-600">GraphQL Client</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🔷</div>
            <h3 className="font-semibold">GraphQL</h3>
            <p className="text-sm text-gray-600">Query Language</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="font-semibold">Tailwind CSS</h3>
            <p className="text-sm text-gray-600">Styling</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
