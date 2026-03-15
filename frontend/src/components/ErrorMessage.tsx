import type { ApolloError } from '@apollo/client';

interface ErrorMessageProps {
  error: ApolloError;
  onRetry?: () => void;
}

function ErrorMessage({ error, onRetry }: ErrorMessageProps) {
  return (
    <div className="card p-6 bg-red-50 border-2 border-red-200">
      <div className="flex items-start space-x-3">
        <div className="text-3xl">⚠️</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Error Loading Data</h3>
          <p className="text-red-700 mb-4">{error.message || 'An unexpected error occurred'}</p>
          {error.graphQLErrors && error.graphQLErrors.length > 0 && (
            <div className="mb-4">
              <h4 className="font-semibold text-red-900 mb-2">GraphQL Errors:</h4>
              <ul className="list-disc list-inside space-y-1">
                {error.graphQLErrors.map((err, index) => (
                  <li key={index} className="text-red-700 text-sm">
                    {err.message}
                    {err.extensions?.code != null && (
                      <span className="ml-2 text-red-600">
                        (Code: {String(err.extensions.code)})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {onRetry && (
            <button onClick={onRetry} className="btn-danger">
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ErrorMessage;
