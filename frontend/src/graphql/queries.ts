import { gql } from '@apollo/client';

export const USER_FRAGMENT = gql`
  fragment UserFields on User {
    id
    username
    email
    role
    avatar
    bio
    postCount
    createdAt
  }
`;

export const POST_FRAGMENT = gql`
  fragment PostFields on Post {
    id
    title
    content
    status
    tags
    likes
    views
    isPopular
    createdAt
    updatedAt
  }
`;

export const COMMENT_FRAGMENT = gql`
  fragment CommentFields on Comment {
    id
    content
    likes
    createdAt
  }
`;

export const GET_USERS = gql`
  ${USER_FRAGMENT}
  query GetUsers {
    users {
      ...UserFields
    }
  }
`;

export const GET_USER = gql`
  ${USER_FRAGMENT}
  ${POST_FRAGMENT}
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserFields
      posts {
        ...PostFields
      }
    }
  }
`;

export const GET_ME = gql`
  ${USER_FRAGMENT}
  query GetMe {
    me {
      ...UserFields
    }
  }
`;

export const GET_POSTS = gql`
  ${POST_FRAGMENT}
  query GetPosts($filter: PostFilterInput, $sortOrder: SortOrder, $limit: Int) {
    posts(filter: $filter, sortOrder: $sortOrder, limit: $limit) {
      ...PostFields
      author {
        id
        username
        avatar
      }
    }
  }
`;

export const GET_POST = gql`
  ${POST_FRAGMENT}
  ${USER_FRAGMENT}
  ${COMMENT_FRAGMENT}
  query GetPost($id: ID!) {
    post(id: $id) {
      ...PostFields
      author {
        ...UserFields
      }
      comments {
        ...CommentFields
        author {
          id
          username
          avatar
        }
      }
    }
  }
`;

export const GET_POSTS_BY_USER = gql`
  ${POST_FRAGMENT}
  query GetPostsByUser($userId: ID!) {
    postsByUser(userId: $userId) {
      ...PostFields
    }
  }
`;

export const SEARCH = gql`
  ${USER_FRAGMENT}
  ${POST_FRAGMENT}
  query Search($query: String!) {
    search(query: $query) {
      ... on User {
        ...UserFields
        __typename
      }
      ... on Post {
        ...PostFields
        author {
          id
          username
          avatar
        }
        __typename
      }
    }
  }
`;

export const GET_COMMENTS = gql`
  ${COMMENT_FRAGMENT}
  query GetComments($postId: ID!) {
    comments(postId: $postId) {
      ...CommentFields
      author {
        id
        username
        avatar
      }
      post {
        id
        title
      }
    }
  }
`;

export const GET_STATS = gql`
  ${POST_FRAGMENT}
  query GetStats {
    stats {
      totalUsers
      totalPosts
      totalComments
      popularPosts {
        ...PostFields
        author {
          id
          username
          avatar
        }
      }
    }
  }
`;
