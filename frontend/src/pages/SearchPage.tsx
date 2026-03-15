import { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { SEARCH } from '../graphql/queries';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import UserCard from '../components/UserCard';
import PostCard from '../components/PostCard';
import type { SearchResult } from '../types';

function SearchPage() {
  const [query, setQuery] = useState('');
  const [executeSearch, { loading, error, data }] = useLazyQuery<{ search: SearchResult[] }>(SEARCH);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      executeSearch({ variables: { query } });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Search</h1>
        <p className="text-gray-600 mt-1">
          Demonstrating Union types — search across users and posts
        </p>
      </div>

      <form onSubmit={handleSearch} className="card p-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for users or posts..."
            className="input flex-1"
          />
          <button type="submit" className="btn-primary">
            Search
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Try searching for: "graphql", "alice", "react", etc.
        </p>
      </form>

      {loading && <LoadingSpinner message="Searching..." />}
      {error && <ErrorMessage error={error} />}

      {data && data.search && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">{data.search.length} Results</h2>
            <div className="text-sm text-gray-600">
              {data.search.filter((r) => r.__typename === 'User').length} users,{' '}
              {data.search.filter((r) => r.__typename === 'Post').length} posts
            </div>
          </div>

          {data.search.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-gray-500 text-lg">No results found for "{query}"</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data.search.map((result) => {
                if (result.__typename === 'User') {
                  return <UserCard key={result.id} user={result} />;
                } else if (result.__typename === 'Post') {
                  return <PostCard key={result.id} post={result} onLike={() => {}} />;
                }
                return null;
              })}
            </div>
          )}
        </div>
      )}

      <div className="card p-6 bg-gray-900 text-gray-100">
        <h3 className="text-lg font-semibold mb-3">GraphQL Query (Union Type):</h3>
        <pre className="text-sm overflow-x-auto">
          {`query Search($query: String!) {
  search(query: $query) {
    ... on User {
      id
      username
      email
      __typename
    }
    ... on Post {
      id
      title
      content
      __typename
    }
  }
}`}
        </pre>
      </div>
    </div>
  );
}

export default SearchPage;
