import type { User, UserRole } from '../types';

interface UserCardProps {
  user: User;
}

const roleColors: Record<UserRole, string> = {
  ADMIN: 'badge-danger',
  MODERATOR: 'badge-warning',
  USER: 'badge-success',
  GUEST: 'badge-info',
};

function UserCard({ user }: UserCardProps) {
  return (
    <div className="card p-6 hover:scale-105 transition-transform duration-300">
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={user.avatar}
          alt={user.username}
          className="w-16 h-16 rounded-full border-2 border-primary-200"
        />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900">{user.username}</h3>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      </div>

      {user.bio && (
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{user.bio}</p>
      )}

      <div className="flex items-center justify-between">
        <span className={`badge ${roleColors[user.role]}`}>{user.role}</span>
        <span className="text-sm text-gray-600">{user.postCount} posts</span>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        Joined {new Date(user.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}

export default UserCard;
