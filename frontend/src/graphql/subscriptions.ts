import { gql } from '@apollo/client';
import { POST_FRAGMENT, COMMENT_FRAGMENT, USER_FRAGMENT } from './queries';

export const POST_CREATED_SUBSCRIPTION = gql`
  ${POST_FRAGMENT}
  subscription OnPostCreated {
    postCreated {
      ...PostFields
      author {
        id
        username
        avatar
      }
    }
  }
`;

export const COMMENT_ADDED_SUBSCRIPTION = gql`
  ${COMMENT_FRAGMENT}
  subscription OnCommentAdded($postId: ID!) {
    commentAdded(postId: $postId) {
      ...CommentFields
      author {
        id
        username
        avatar
      }
    }
  }
`;

export const POST_LIKED_SUBSCRIPTION = gql`
  subscription OnPostLiked {
    postLiked {
      id
      likes
    }
  }
`;

export const USER_UPDATED_SUBSCRIPTION = gql`
  ${USER_FRAGMENT}
  subscription OnUserUpdated {
    userUpdated {
      ...UserFields
    }
  }
`;
