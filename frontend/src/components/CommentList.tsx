import type { Comment } from '../types';

interface CommentListProps {
  comments: Comment[];
}

function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No comments yet. Be the first to comment!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="flex space-x-3">
          <img
            src={comment.author.avatar}
            alt={comment.author.username}
            className="w-10 h-10 rounded-full flex-shrink-0"
          />
          <div className="flex-1 bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">{comment.author.username}</span>
              <span className="text-xs text-gray-500">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-gray-700">{comment.content}</p>
            <div className="mt-2 flex items-center space-x-2 text-sm text-gray-600">
              <button className="hover:text-red-500 transition-colors">
                ❤️ {comment.likes}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CommentList;
