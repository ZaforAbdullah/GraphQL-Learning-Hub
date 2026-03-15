import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { GET_POST } from '../graphql/queries';
import { CREATE_COMMENT } from '../graphql/mutations';
import { COMMENT_ADDED_SUBSCRIPTION } from '../graphql/subscriptions';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import CommentList from '../components/CommentList';
import type { Post, Comment } from '../types';

function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [commentContent, setCommentContent] = useState('');

  const { loading, error, data, refetch } = useQuery<{ post: Post & { comments: Comment[] } }>(
    GET_POST,
    { variables: { id } }
  );

  useSubscription(COMMENT_ADDED_SUBSCRIPTION, {
    variables: { postId: id },
    onData: () => {
      refetch();
    },
  });

  const [createComment, { loading: commentLoading }] = useMutation(CREATE_COMMENT, {
    onCompleted: () => {
      setCommentContent('');
      refetch();
    },
  });

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    createComment({
      variables: {
        input: {
          content: commentContent,
          postId: id,
          authorId: '1',
        },
      },
    });
  };

  if (loading) return <LoadingSpinner message="Loading post..." />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;

  const { post } = data!;

  return (
    <div className="max-w-4xl mx-auto space-y-6 fade-in">
      <div className="card p-8">
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={post.author.avatar}
            alt={post.author.username}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{post.author.username}</h3>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="ml-auto">
            <span
              className={`badge ${
                post.status === 'PUBLISHED'
                  ? 'badge-success'
                  : post.status === 'DRAFT'
                  ? 'badge-warning'
                  : 'badge-info'
              }`}
            >
              {post.status}
            </span>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag, i) => (
            <span key={i} className="badge badge-info">
              #{tag}
            </span>
          ))}
        </div>

        <div className="prose max-w-none mb-6">
          <p className="text-gray-700 leading-relaxed">{post.content}</p>
        </div>

        <div className="flex items-center space-x-6 text-gray-600 border-t pt-4">
          <div className="flex items-center space-x-2">
            <span>❤️</span>
            <span>{post.likes} likes</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>👁️</span>
            <span>{post.views} views</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>💬</span>
            <span>{post.comments?.length ?? 0} comments</span>
          </div>
          {post.isPopular && (
            <div className="flex items-center space-x-2 text-yellow-600">
              <span>🔥</span>
              <span className="font-semibold">Popular</span>
            </div>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Comments ({post.comments?.length ?? 0})
        </h2>

        <form onSubmit={handleSubmitComment} className="mb-6">
          <textarea
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            placeholder="Add a comment..."
            className="textarea mb-3"
            rows={3}
            disabled={commentLoading}
          />
          <button
            type="submit"
            disabled={commentLoading || !commentContent.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {commentLoading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>

        <CommentList comments={post.comments ?? []} />

        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2 text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">
              Real-time updates enabled (subscriptions active)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostDetailPage;
