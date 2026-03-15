export type UserRole = 'ADMIN' | 'USER' | 'MODERATOR' | 'GUEST';
export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type SortOrder = 'ASC' | 'DESC';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  postCount: number;
  createdAt: string;
}

export interface PostAuthor {
  id: string;
  username: string;
  avatar?: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  status: PostStatus;
  author: PostAuthor;
  tags: string[];
  likes: number;
  views: number;
  isPopular: boolean;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  content: string;
  author: PostAuthor;
  likes: number;
  createdAt: string;
}

export interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
  popularPosts: (Post & { author: PostAuthor })[];
}

export interface PostFilterInput {
  status?: PostStatus;
  authorId?: string;
  tag?: string;
  minLikes?: number;
}

export type SearchResult =
  | (User & { __typename: 'User' })
  | (Post & { __typename: 'Post' });
