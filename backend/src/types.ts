export type UserRole = 'ADMIN' | 'USER' | 'MODERATOR' | 'GUEST';
export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type SortOrder = 'ASC' | 'DESC';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  avatar: string | null;
  bio: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  status: PostStatus;
  authorId: string;
  tags: string[];
  likes: number;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  content: string;
  authorId: string;
  postId: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface GraphQLContext {}

export interface PostFilterInput {
  status?: PostStatus;
  authorId?: string;
  tag?: string;
  minLikes?: number;
}

export interface CreateUserInput {
  username: string;
  email: string;
  password: string;
  role?: UserRole;
  avatar?: string;
  bio?: string;
}

export interface UpdateUserInput {
  username?: string;
  email?: string;
  role?: UserRole;
  avatar?: string;
  bio?: string;
}

export interface CreatePostInput {
  title: string;
  content: string;
  status?: PostStatus;
  tags: string[];
  authorId: string;
}

export interface UpdatePostInput {
  title?: string;
  content?: string;
  status?: PostStatus;
  tags?: string[];
}

export interface CreateCommentInput {
  content: string;
  postId: string;
  authorId: string;
}
