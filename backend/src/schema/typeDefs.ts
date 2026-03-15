export const typeDefs = `#graphql
  enum UserRole {
    ADMIN
    USER
    MODERATOR
    GUEST
  }

  enum PostStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
  }

  enum SortOrder {
    ASC
    DESC
  }

  interface Timestamped {
    createdAt: String!
    updatedAt: String!
  }

  interface Node {
    id: ID!
  }

  type User implements Node & Timestamped {
    id: ID!
    username: String!
    email: String!
    role: UserRole!
    avatar: String
    bio: String
    posts: [Post!]!
    comments: [Comment!]!
    createdAt: String!
    updatedAt: String!
    postCount: Int!
  }

  type Post implements Node & Timestamped {
    id: ID!
    title: String!
    content: String!
    status: PostStatus!
    author: User!
    comments: [Comment!]!
    tags: [String!]!
    likes: Int!
    views: Int!
    createdAt: String!
    updatedAt: String!
    isPopular: Boolean!
  }

  type Comment implements Node & Timestamped {
    id: ID!
    content: String!
    author: User!
    post: Post!
    likes: Int!
    createdAt: String!
    updatedAt: String!
  }

  union SearchResult = User | Post

  input CreateUserInput {
    username: String!
    email: String!
    password: String!
    role: UserRole = USER
    avatar: String
    bio: String
  }

  input UpdateUserInput {
    username: String
    email: String
    role: UserRole
    avatar: String
    bio: String
  }

  input CreatePostInput {
    title: String!
    content: String!
    status: PostStatus = DRAFT
    tags: [String!]!
    authorId: ID!
  }

  input UpdatePostInput {
    title: String
    content: String
    status: PostStatus
    tags: [String!]
  }

  input CreateCommentInput {
    content: String!
    postId: ID!
    authorId: ID!
  }

  input PostFilterInput {
    status: PostStatus
    authorId: ID
    tag: String
    minLikes: Int
  }

  type Stats {
    totalUsers: Int!
    totalPosts: Int!
    totalComments: Int!
    popularPosts: [Post!]!
  }

  type Query {
    user(id: ID!): User
    users: [User!]!
    me: User
    post(id: ID!): Post
    posts(filter: PostFilterInput, sortOrder: SortOrder = DESC, limit: Int = 10): [Post!]!
    postsByUser(userId: ID!): [Post!]!
    search(query: String!): [SearchResult!]!
    comments(postId: ID!): [Comment!]!
    stats: Stats!
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User!
    deleteUser(id: ID!): Boolean!
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): Boolean!
    likePost(id: ID!): Post!
    createComment(input: CreateCommentInput!): Comment!
    deleteComment(id: ID!): Boolean!
    likeComment(id: ID!): Comment!
  }

  type Subscription {
    postCreated: Post!
    commentAdded(postId: ID!): Comment!
    postLiked: Post!
    userUpdated: User!
  }
`;
