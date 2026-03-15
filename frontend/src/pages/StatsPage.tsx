import { useQuery } from '@apollo/client';
import { Link } from 'react-router-dom';
import { GET_STATS } from '../graphql/queries';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import type { Stats, Post } from '../types';

function StatsPage() {
  const { loading, error, data, refetch } = useQuery<{ stats: Stats }>(GET_STATS);

  if (loading) return <LoadingSpinner message="Loading statistics..." />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;

  const { stats } = data!;

  return (
    <div className="space-y-6 fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Platform Statistics</h1>
          <p className="text-gray-600 mt-1">Demonstrating aggregations and computed fields</p>
        </div>
        <button onClick={() => refetch()} className="btn-secondary">
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-4xl mb-2">👥</div>
          <div className="text-4xl font-bold mb-2">{stats.totalUsers}</div>
          <div className="text-blue-100">Total Users</div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-4xl mb-2">📝</div>
          <div className="text-4xl font-bold mb-2">{stats.totalPosts}</div>
          <div className="text-purple-100">Total Posts</div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-4xl mb-2">💬</div>
          <div className="text-4xl font-bold mb-2">{stats.totalComments}</div>
          <div className="text-green-100">Total Comments</div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🔥 Most Popular Posts</h2>
        <div className="space-y-4">
          {stats.popularPosts.map((post, index) => (
            <Link
              key={post.id}
              to={`/posts/${post.id}`}
              className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  #{index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>❤️ {post.likes} likes</span>
                    <span>👁️ {post.views} views</span>
                    <span>by {post.author.username}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="badge badge-info text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Engagement Metrics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Posts per User</span>
              <span className="font-semibold">
                {(stats.totalPosts / stats.totalUsers).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Comments per Post</span>
              <span className="font-semibold">
                {(stats.totalComments / stats.totalPosts).toFixed(1)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interactions</span>
              <span className="font-semibold">
                {stats.popularPosts.reduce((sum, p) => sum + p.likes, 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h3>
          <div className="space-y-2">
            {getTopTags(stats.popularPosts).map(({ tag, count }) => (
              <div key={tag} className="flex items-center justify-between">
                <span className="text-gray-700">#{tag}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(count / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function getTopTags(posts: Post[]): { tag: string; count: number }[] {
  const tagCounts: Record<string, number> = {};
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    });
  });

  return Object.entries(tagCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([tag, count]) => ({ tag, count }));
}

export default StatsPage;
