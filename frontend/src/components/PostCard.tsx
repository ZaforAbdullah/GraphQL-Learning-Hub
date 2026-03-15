import { Link } from 'react-router-dom';
import type { Post, PostStatus } from '../types';

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
}

const statusColors: Record<PostStatus, string> = {
  PUBLISHED: 'badge-success',
  DRAFT: 'badge-warning',
  ARCHIVED: 'badge-info',
};

function PostCard({ post, onLike }: PostCardProps) {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.author.avatar}
            alt={post.author.username}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h4 className="font-semibold text-gray-900">{post.author.username}</h4>
            <p className="text-xs text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <span className={`badge ${statusColors[post.status]}`}>{post.status}</span>
      </div>

      <Link to={`/posts/${post.id}`} className="block mb-4 group">
        <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-700 line-clamp-2">{post.content}</p>
      </Link>

      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag, index) => (
          <span key={index} className="badge badge-info text-xs">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-gray-600 border-t pt-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onLike?.(post.id)}
            className="flex items-center space-x-1 hover:text-red-500 transition-colors"
          >
            <span>❤️</span>
            <span>{post.likes}</span>
          </button>
          <div className="flex items-center space-x-1">
            <span>👁️</span>
            <span>{post.views}</span>
          </div>
        </div>
        {post.isPopular && (
          <span className="text-yellow-600 font-semibold text-sm">🔥 Popular</span>
        )}
      </div>
    </div>
  );
}

export default PostCard;
