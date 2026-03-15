import { useQuery } from '@apollo/client';
import { GET_USERS } from '../graphql/queries';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import UserCard from '../components/UserCard';
import type { User } from '../types';

function UsersPage() {
  const { loading, error, data, refetch } = useQuery<{ users: User[] }>(GET_USERS);

  if (loading) return <LoadingSpinner message="Loading users..." />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;

  return (
    <div className="space-y-6 fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600 mt-1">Demonstrating GraphQL queries with relationships</p>
        </div>
        <button onClick={() => refetch()} className="btn-secondary">
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data!.users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <div className="card p-6 bg-gray-900 text-gray-100">
        <h3 className="text-lg font-semibold mb-3">GraphQL Query Used:</h3>
        <pre className="text-sm overflow-x-auto">
          {`query GetUsers {
  users {
    id
    username
    email
    role
    avatar
    bio
    postCount
    createdAt
  }
}`}
        </pre>
      </div>
    </div>
  );
}

export default UsersPage;
