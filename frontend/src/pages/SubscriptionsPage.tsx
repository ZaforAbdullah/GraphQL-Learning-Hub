import { useState } from 'react';
import { useSubscription } from '@apollo/client';
import type { ReactNode } from 'react';
import {
  POST_CREATED_SUBSCRIPTION,
  POST_LIKED_SUBSCRIPTION,
  USER_UPDATED_SUBSCRIPTION,
} from '../graphql/subscriptions';
import type { Post, User } from '../types';

interface PostEvent {
  id: number;
  timestamp: Date;
  post: Post;
}

interface LikeEvent {
  id: number;
  timestamp: Date;
  postId: string;
  likes: number;
}

interface UserEvent {
  id: number;
  timestamp: Date;
  user: User;
}

function SubscriptionsPage() {
  const [postEvents, setPostEvents] = useState<PostEvent[]>([]);
  const [likeEvents, setLikeEvents] = useState<LikeEvent[]>([]);
  const [userEvents, setUserEvents] = useState<UserEvent[]>([]);

  useSubscription<{ postCreated: Post }>(POST_CREATED_SUBSCRIPTION, {
    onData: ({ data }) => {
      const post = data?.data?.postCreated;
      if (!post) return;
      setPostEvents((prev) => [
        { id: Date.now(), timestamp: new Date(), post },
        ...prev.slice(0, 9),
      ]);
    },
  });

  useSubscription<{ postLiked: { id: string; likes: number } }>(POST_LIKED_SUBSCRIPTION, {
    onData: ({ data }) => {
      const post = data?.data?.postLiked;
      if (!post) return;
      setLikeEvents((prev) => [
        { id: Date.now(), timestamp: new Date(), postId: post.id, likes: post.likes },
        ...prev.slice(0, 9),
      ]);
    },
  });

  useSubscription<{ userUpdated: User }>(USER_UPDATED_SUBSCRIPTION, {
    onData: ({ data }) => {
      const user = data?.data?.userUpdated;
      if (!user) return;
      setUserEvents((prev) => [
        { id: Date.now(), timestamp: new Date(), user },
        ...prev.slice(0, 9),
      ]);
    },
  });

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Real-time Updates</h1>
        <p className="text-gray-600 mt-1">Demonstrating GraphQL Subscriptions with WebSocket</p>
      </div>

      <div className="card p-6 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
        <div className="flex items-center space-x-4">
          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse flex-shrink-0"></div>
          <div>
            <h3 className="font-semibold text-gray-900">Live Connection Active</h3>
            <p className="text-sm text-gray-600 mt-1">
              Subscriptions are listening for real-time updates. Try creating a post, liking
              content, or updating users in another tab to see updates here.
            </p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">How to Test Real-time Updates</h2>
        <div className="space-y-3 text-gray-700">
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <p>Open this page in two browser tabs side by side</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <p>In one tab, go to Posts page and create a new post</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <p>Watch this tab receive the update in real-time!</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <EventStream
          title="📝 New Posts"
          events={postEvents}
          renderEvent={(event: PostEvent) => (
            <div>
              <div className="font-semibold text-gray-900 text-sm">{event.post.title}</div>
              <div className="text-xs text-gray-600 mt-1">by {event.post.author.username}</div>
            </div>
          )}
          emptyMessage="Waiting for new posts..."
        />

        <EventStream
          title="❤️ Post Likes"
          events={likeEvents}
          renderEvent={(event: LikeEvent) => (
            <div>
              <div className="font-semibold text-gray-900 text-sm">
                Post #{event.postId.slice(0, 8)}
              </div>
              <div className="text-xs text-gray-600 mt-1">{event.likes} likes</div>
            </div>
          )}
          emptyMessage="Waiting for likes..."
        />

        <EventStream
          title="👤 User Updates"
          events={userEvents}
          renderEvent={(event: UserEvent) => (
            <div>
              <div className="font-semibold text-gray-900 text-sm">{event.user.username}</div>
              <div className="text-xs text-gray-600 mt-1">{event.user.role}</div>
            </div>
          )}
          emptyMessage="Waiting for user updates..."
        />
      </div>

      <div className="card p-6 bg-gray-900 text-gray-100">
        <h3 className="text-lg font-semibold mb-3">GraphQL Subscription Example:</h3>
        <pre className="text-sm overflow-x-auto">
          {`subscription OnPostCreated {
  postCreated {
    id
    title
    author {
      username
    }
  }
}

// In React with Apollo Client:
useSubscription(POST_CREATED_SUBSCRIPTION, {
  onData: ({ data }) => {
    console.log('New post:', data.data.postCreated);
  }
});`}
        </pre>
      </div>
    </div>
  );
}

interface EventStreamProps<T extends { id: number; timestamp: Date }> {
  title: string;
  events: T[];
  renderEvent: (event: T) => ReactNode;
  emptyMessage: string;
}

function EventStream<T extends { id: number; timestamp: Date }>({
  title,
  events,
  renderEvent,
  emptyMessage,
}: EventStreamProps<T>) {
  return (
    <div className="card p-4">
      <h3 className="font-bold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
        {events.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">{emptyMessage}</div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="p-3 bg-gray-50 rounded-lg border border-gray-200 animate-fade-in"
            >
              {renderEvent(event)}
              <div className="text-xs text-gray-400 mt-2">
                {event.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SubscriptionsPage;
