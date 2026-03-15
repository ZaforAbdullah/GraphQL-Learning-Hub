import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_POSTS } from '../graphql/queries';
import { CREATE_POST, LIKE_POST } from '../graphql/mutations';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import PostCard from '../components/PostCard';
import CreatePostForm from '../components/CreatePostForm';
import type { Post, PostFilterInput } from '../types';

function PostsPage() {
  const [filter, setFilter] = useState<PostFilterInput>({ status: 'PUBLISHED' });
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { loading, error, data, refetch } = useQuery<{ posts: Post[] }>(GET_POSTS, {
    variables: { filter, sortOrder: 'DESC', limit: 20 },
  });

  const [createPost] = useMutation<{ createPost: Post }>(CREATE_POST, {
    update(cache, { data: mutationData }) {
      const existing = cache.readQuery<{ posts: Post[] }>({
        query: GET_POSTS,
        variables: { filter, sortOrder: 'DESC', limit: 20 },
      });
      if (existing && mutationData) {
        cache.writeQuery({
          query: GET_POSTS,
          variables: { filter, sortOrder: 'DESC', limit: 20 },
          data: { posts: [mutationData.createPost, ...existing.posts] },
        });
      }
    },
    onCompleted: () => {
      setShowCreateForm(false);
      refetch();
    },
  });

  const [likePost] = useMutation(LIKE_POST, {
    optimisticResponse: (vars: { id: string }) => ({
      __typename: 'Mutation',
      likePost: {
        __typename: 'Post',
        id: vars.id,
        likes: (data?.posts.find((p) => p.id === vars.id)?.likes ?? 0) + 1,
      },
    }),
  });

  const handleLike = (postId: string) => {
    likePost({ variables: { id: postId } });
  };

  if (loading) return <LoadingSpinner message="Loading posts..." />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;

  return (
    <div className="space-y-6 fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Posts</h1>
          <p className="text-gray-600 mt-1">
            Demonstrating queries, mutations, and optimistic UI
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => refetch()} className="btn-secondary">
            Refresh
          </button>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="btn-primary"
          >
            {showCreateForm ? 'Cancel' : 'Create Post'}
          </button>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Filter by Status:</h3>
        <div className="flex flex-wrap gap-2">
          {(['PUBLISHED', 'DRAFT', 'ARCHIVED'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter({ status })}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter.status === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {showCreateForm && (
        <CreatePostForm
          onSubmit={createPost}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      <div className="space-y-4">
        {data!.posts.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-gray-500 text-lg">
              No posts found with status: {filter.status}
            </p>
          </div>
        ) : (
          data!.posts.map((post) => (
            <PostCard key={post.id} post={post} onLike={handleLike} />
          ))
        )}
      </div>
    </div>
  );
}

export default PostsPage;
