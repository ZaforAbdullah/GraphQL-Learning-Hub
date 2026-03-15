interface Concept {
  title: string;
  icon: string;
  description: string;
  examples: string[];
  code: string;
}

const concepts: Concept[] = [
  {
    title: 'Queries',
    icon: '🔍',
    description: 'Read operations to fetch data from the server',
    examples: [
      'Simple queries: Get all users',
      'Queries with arguments: Get user by ID',
      'Nested queries: Get user with their posts',
      'Variables: Dynamic query parameters',
    ],
    code: `query GetUser($id: ID!) {
  user(id: $id) {
    id
    username
    posts {
      title
    }
  }
}`,
  },
  {
    title: 'Mutations',
    icon: '✏️',
    description: 'Write operations to modify data on the server',
    examples: [
      'Create: Add new data',
      'Update: Modify existing data',
      'Delete: Remove data',
      'Input types: Structured mutation arguments',
    ],
    code: `mutation CreatePost($input: CreatePostInput!) {
  createPost(input: $input) {
    id
    title
    status
  }
}`,
  },
  {
    title: 'Subscriptions',
    icon: '⚡',
    description: 'Real-time updates via WebSocket connections',
    examples: [
      'Subscribe to new data',
      'Filtered subscriptions',
      'Real-time notifications',
      'Live data synchronization',
    ],
    code: `subscription OnPostCreated {
  postCreated {
    id
    title
    author {
      username
    }
  }
}`,
  },
  {
    title: 'Types',
    icon: '📦',
    description: 'Define the shape of your data',
    examples: [
      'Object types: Custom data structures',
      'Scalar types: String, Int, Boolean, ID, Float',
      'Non-null types: Required fields (!)',
      'List types: Arrays of data',
    ],
    code: `type User {
  id: ID!
  username: String!
  posts: [Post!]!
}`,
  },
  {
    title: 'Enums',
    icon: '🎯',
    description: 'Restrict values to a specific set',
    examples: [
      'Fixed set of values',
      'Type-safe constants',
      'Status indicators',
      'Role definitions',
    ],
    code: `enum UserRole {
  ADMIN
  USER
  MODERATOR
  GUEST
}`,
  },
  {
    title: 'Interfaces',
    icon: '🔗',
    description: 'Abstract types that other types implement',
    examples: [
      'Shared fields across types',
      'Common patterns',
      'Polymorphic queries',
      'Type guarantees',
    ],
    code: `interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  username: String!
}`,
  },
  {
    title: 'Unions',
    icon: '🔀',
    description: 'A type that could be one of several types',
    examples: [
      'Polymorphic results',
      'Search results',
      'Multiple return types',
      'Type discrimination',
    ],
    code: `union SearchResult = User | Post

query Search($query: String!) {
  search(query: $query) {
    ... on User { username }
    ... on Post { title }
  }
}`,
  },
  {
    title: 'Input Types',
    icon: '📝',
    description: 'Special object types for mutation arguments',
    examples: [
      'Structured mutation data',
      'Form inputs',
      'Validation',
      'Default values',
    ],
    code: `input CreateUserInput {
  username: String!
  email: String!
  role: UserRole = USER
}`,
  },
  {
    title: 'Fragments',
    icon: '🧩',
    description: 'Reusable units of query logic',
    examples: [
      'Share field selections',
      'Reduce repetition',
      'Consistent queries',
      'Maintainability',
    ],
    code: `fragment UserFields on User {
  id
  username
  email
}

query {
  users {
    ...UserFields
  }
}`,
  },
  {
    title: 'Directives',
    icon: '🎭',
    description: 'Modify query execution behavior',
    examples: [
      '@include: Conditionally include fields',
      '@skip: Conditionally skip fields',
      '@deprecated: Mark fields as deprecated',
      'Custom directives',
    ],
    code: `query GetUser($withPosts: Boolean!) {
  user(id: "1") {
    username
    posts @include(if: $withPosts) {
      title
    }
  }
}`,
  },
  {
    title: 'Arguments',
    icon: '🎛️',
    description: 'Parameters for queries and fields',
    examples: [
      'Filter data',
      'Sort results',
      'Pagination',
      'Search criteria',
    ],
    code: `query GetPosts(
  $filter: PostFilterInput
  $sortOrder: SortOrder
) {
  posts(filter: $filter, sortOrder: $sortOrder) {
    title
  }
}`,
  },
  {
    title: 'Relationships',
    icon: '🔗',
    description: 'Connect data across types',
    examples: [
      'One-to-many: User has many posts',
      'Many-to-one: Post belongs to user',
      'Nested queries',
      'Data graph traversal',
    ],
    code: `query {
  user(id: "1") {
    username
    posts {
      title
      comments {
        content
      }
    }
  }
}`,
  },
];

function ConceptsPage() {
  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">GraphQL Concepts</h1>
        <p className="text-gray-600 mt-2">Comprehensive guide to all GraphQL concepts</p>
      </div>

      <div className="space-y-6">
        {concepts.map((concept, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 text-4xl">{concept.icon}</div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{concept.title}</h2>
                <p className="text-gray-600 mb-4">{concept.description}</p>

                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Key Points:</h3>
                  <ul className="space-y-1">
                    {concept.examples.map((example, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span className="text-gray-700">{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                  <pre className="text-sm overflow-x-auto">{concept.code}</pre>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6 bg-gradient-to-r from-purple-50 to-pink-50">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Learn More</h2>
        <div className="space-y-3">
          <a
            href="https://graphql.org/learn/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <span className="font-semibold text-gray-900">Official GraphQL Documentation</span>
            <span className="text-gray-600 text-sm block mt-1">
              Learn GraphQL from the official docs
            </span>
          </a>
          <a
            href="https://www.apollographql.com/docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <span className="font-semibold text-gray-900">Apollo Client Documentation</span>
            <span className="text-gray-600 text-sm block mt-1">
              Complete guide to Apollo Client
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ConceptsPage;
