import { GraphQLError } from 'graphql';
import { PubSub } from 'graphql-subscriptions';
import { users, posts, comments, generateId, getCurrentTimestamp } from '../data/mockData';
import type {
  User,
  Post,
  Comment,
  GraphQLContext,
  PostFilterInput,
  CreateUserInput,
  UpdateUserInput,
  CreatePostInput,
  UpdatePostInput,
  CreateCommentInput,
  SortOrder,
} from '../types.ts';

const pubsub = new PubSub();

const POST_CREATED = 'POST_CREATED';
const COMMENT_ADDED = 'COMMENT_ADDED';
const POST_LIKED = 'POST_LIKED';
const USER_UPDATED = 'USER_UPDATED';

const Query = {
  user: (_parent: unknown, args: { id: string }): User => {
    const user = users.find((u) => u.id === args.id);
    if (!user) {
      throw new GraphQLError('User not found', {
        extensions: { code: 'USER_NOT_FOUND', id: args.id },
      });
    }
    return user;
  },

  users: (): User[] => {
    return users;
  },

  me: (): User | undefined => {
    return users.find((u) => u.role === 'ADMIN');
  },

  post: (_parent: unknown, args: { id: string }): Post => {
    const post = posts.find((p) => p.id === args.id);
    if (!post) {
      throw new GraphQLError('Post not found', {
        extensions: { code: 'POST_NOT_FOUND', id: args.id },
      });
    }
    return post;
  },

  posts: (
    _parent: unknown,
    args: { filter?: PostFilterInput; sortOrder?: SortOrder; limit?: number }
  ): Post[] => {
    let filtered = [...posts];

    if (args.filter) {
      const { status, authorId, tag, minLikes } = args.filter;
      if (status) filtered = filtered.filter((p) => p.status === status);
      if (authorId) filtered = filtered.filter((p) => p.authorId === authorId);
      if (tag) filtered = filtered.filter((p) => p.tags.includes(tag));
      if (minLikes !== undefined) filtered = filtered.filter((p) => p.likes >= minLikes);
    }

    const sortOrder = args.sortOrder ?? 'DESC';
    filtered.sort((a, b) => {
      const diff = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return sortOrder === 'DESC' ? diff : -diff;
    });

    return filtered.slice(0, args.limit ?? 10);
  },

  postsByUser: (_parent: unknown, args: { userId: string }): Post[] => {
    return posts.filter((p) => p.authorId === args.userId);
  },

  search: (_parent: unknown, args: { query: string }): (User | Post)[] => {
    const q = args.query.toLowerCase();
    const results: (User | Post)[] = [];

    users.forEach((user) => {
      if (
        user.username.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        (user.bio && user.bio.toLowerCase().includes(q))
      ) {
        results.push(user);
      }
    });

    posts.forEach((post) => {
      if (
        post.title.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      ) {
        results.push(post);
      }
    });

    return results;
  },

  comments: (_parent: unknown, args: { postId: string }): Comment[] => {
    return comments.filter((c) => c.postId === args.postId);
  },

  stats: () => {
    const popularPosts = [...posts]
      .sort((a, b) => b.likes + b.views - (a.likes + a.views))
      .slice(0, 5);

    return {
      totalUsers: users.length,
      totalPosts: posts.length,
      totalComments: comments.length,
      popularPosts,
    };
  },
};

const Mutation = {
  createUser: (_parent: unknown, args: { input: CreateUserInput }): User => {
    const { input } = args;

    if (users.find((u) => u.email === input.email)) {
      throw new GraphQLError('User with this email already exists', {
        extensions: { code: 'DUPLICATE_EMAIL' },
      });
    }

    const newUser: User = {
      id: generateId(),
      username: input.username,
      email: input.email,
      role: input.role ?? 'USER',
      avatar: input.avatar ?? null,
      bio: input.bio ?? null,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    users.push(newUser);
    pubsub.publish(USER_UPDATED, { userUpdated: newUser });
    return newUser;
  },

  updateUser: (_parent: unknown, args: { id: string; input: UpdateUserInput }): User => {
    const { id, input } = args;

    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new GraphQLError('User not found', { extensions: { code: 'USER_NOT_FOUND' } });
    }

    users[index] = { ...users[index], ...input, updatedAt: getCurrentTimestamp() };
    pubsub.publish(USER_UPDATED, { userUpdated: users[index] });
    return users[index];
  },

  deleteUser: (_parent: unknown, args: { id: string }): boolean => {
    const { id } = args;

    const index = users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new GraphQLError('User not found', { extensions: { code: 'USER_NOT_FOUND' } });
    }

    users.splice(index, 1);

    const postIds = posts.filter((p) => p.authorId === id).map((p) => p.id);
    postIds.forEach((pid) => {
      const pi = posts.findIndex((p) => p.id === pid);
      if (pi !== -1) posts.splice(pi, 1);
    });

    const commentIndexes = comments
      .map((c, i) => (c.authorId === id ? i : -1))
      .filter((i) => i !== -1)
      .reverse();
    commentIndexes.forEach((i) => comments.splice(i, 1));

    return true;
  },

  createPost: (_parent: unknown, args: { input: CreatePostInput }): Post => {
    const { input } = args;

    if (!users.find((u) => u.id === input.authorId)) {
      throw new GraphQLError('Author not found', { extensions: { code: 'AUTHOR_NOT_FOUND' } });
    }

    const newPost: Post = {
      id: generateId(),
      title: input.title,
      content: input.content,
      status: input.status ?? 'DRAFT',
      authorId: input.authorId,
      tags: input.tags,
      likes: 0,
      views: 0,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    posts.push(newPost);
    pubsub.publish(POST_CREATED, { postCreated: newPost });
    return newPost;
  },

  updatePost: (_parent: unknown, args: { id: string; input: UpdatePostInput }): Post => {
    const { id, input } = args;

    const index = posts.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new GraphQLError('Post not found', { extensions: { code: 'POST_NOT_FOUND' } });
    }

    posts[index] = { ...posts[index], ...input, updatedAt: getCurrentTimestamp() };
    return posts[index];
  },

  deletePost: (_parent: unknown, args: { id: string }): boolean => {
    const { id } = args;

    const index = posts.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new GraphQLError('Post not found', { extensions: { code: 'POST_NOT_FOUND' } });
    }

    posts.splice(index, 1);

    const commentIndexes = comments
      .map((c, i) => (c.postId === id ? i : -1))
      .filter((i) => i !== -1)
      .reverse();
    commentIndexes.forEach((i) => comments.splice(i, 1));

    return true;
  },

  likePost: (_parent: unknown, args: { id: string }): Post => {
    const post = posts.find((p) => p.id === args.id);
    if (!post) {
      throw new GraphQLError('Post not found', { extensions: { code: 'POST_NOT_FOUND' } });
    }

    post.likes += 1;
    post.updatedAt = getCurrentTimestamp();
    pubsub.publish(POST_LIKED, { postLiked: post });
    return post;
  },

  createComment: (_parent: unknown, args: { input: CreateCommentInput }): Comment => {
    const { input } = args;

    if (!posts.find((p) => p.id === input.postId)) {
      throw new GraphQLError('Post not found', { extensions: { code: 'POST_NOT_FOUND' } });
    }
    if (!users.find((u) => u.id === input.authorId)) {
      throw new GraphQLError('Author not found', { extensions: { code: 'AUTHOR_NOT_FOUND' } });
    }

    const newComment: Comment = {
      id: generateId(),
      content: input.content,
      postId: input.postId,
      authorId: input.authorId,
      likes: 0,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    comments.push(newComment);
    pubsub.publish(COMMENT_ADDED, { commentAdded: newComment, postId: input.postId });
    return newComment;
  },

  deleteComment: (_parent: unknown, args: { id: string }): boolean => {
    const index = comments.findIndex((c) => c.id === args.id);
    if (index === -1) {
      throw new GraphQLError('Comment not found', { extensions: { code: 'COMMENT_NOT_FOUND' } });
    }
    comments.splice(index, 1);
    return true;
  },

  likeComment: (_parent: unknown, args: { id: string }): Comment => {
    const comment = comments.find((c) => c.id === args.id);
    if (!comment) {
      throw new GraphQLError('Comment not found', { extensions: { code: 'COMMENT_NOT_FOUND' } });
    }
    comment.likes += 1;
    comment.updatedAt = getCurrentTimestamp();
    return comment;
  },
};

const Subscription = {
  postCreated: {
    subscribe: () => pubsub.asyncIterator<Post>([POST_CREATED]),
  },
  commentAdded: {
    subscribe: () => pubsub.asyncIterator<Comment>([COMMENT_ADDED]),
    resolve: (payload: { commentAdded: Comment; postId: string }, args: { postId: string }) => {
      return payload.postId === args.postId ? payload.commentAdded : null;
    },
  },
  postLiked: {
    subscribe: () => pubsub.asyncIterator<Post>([POST_LIKED]),
  },
  userUpdated: {
    subscribe: () => pubsub.asyncIterator<User>([USER_UPDATED]),
  },
};

const UserResolver = {
  posts: (parent: User): Post[] => posts.filter((p) => p.authorId === parent.id),
  comments: (parent: User): Comment[] => comments.filter((c) => c.authorId === parent.id),
  postCount: (parent: User): number => posts.filter((p) => p.authorId === parent.id).length,
};

const PostResolver = {
  author: (parent: Post): User | undefined => users.find((u) => u.id === parent.authorId),
  comments: (parent: Post): Comment[] => comments.filter((c) => c.postId === parent.id),
  isPopular: (parent: Post): boolean => parent.likes > 50 || parent.views > 150,
};

const CommentResolver = {
  author: (parent: Comment): User | undefined => users.find((u) => u.id === parent.authorId),
  post: (parent: Comment): Post | undefined => posts.find((p) => p.id === parent.postId),
};

const SearchResultResolver = {
  __resolveType: (obj: User | Post): 'User' | 'Post' | null => {
    if ('username' in obj) return 'User';
    if ('title' in obj) return 'Post';
    return null;
  },
};

export const resolvers = {
  Query,
  Mutation,
  Subscription,
  User: UserResolver,
  Post: PostResolver,
  Comment: CommentResolver,
  SearchResult: SearchResultResolver,
};

export type { GraphQLContext };
