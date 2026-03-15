import { Routes, Route, Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import HomePage from './pages/HomePage';
import UsersPage from './pages/UsersPage';
import PostsPage from './pages/PostsPage';
import PostDetailPage from './pages/PostDetailPage';
import SearchPage from './pages/SearchPage';
import StatsPage from './pages/StatsPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import ConceptsPage from './pages/ConceptsPage';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">GQL</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">GraphQL Learning</h1>
                <p className="text-xs text-gray-500">All Concepts Demo</p>
              </div>
            </Link>

            <div className="hidden md:flex space-x-1">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/users">Users</NavItem>
              <NavItem to="/posts">Posts</NavItem>
              <NavItem to="/search">Search</NavItem>
              <NavItem to="/stats">Stats</NavItem>
              <NavItem to="/subscriptions">Real-time</NavItem>
              <NavItem to="/concepts">Concepts</NavItem>
            </div>

            <a
              href="https://github.com/ZaforAbdullah/GraphQL-Learning-Hub"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">GitHub</span>
            </a>
          </div>
        </div>

        <div className="md:hidden border-t border-gray-200">
          <div className="flex overflow-x-auto space-x-1 px-4 py-2">
            <MobileNavItem to="/">Home</MobileNavItem>
            <MobileNavItem to="/users">Users</MobileNavItem>
            <MobileNavItem to="/posts">Posts</MobileNavItem>
            <MobileNavItem to="/search">Search</MobileNavItem>
            <MobileNavItem to="/stats">Stats</MobileNavItem>
            <MobileNavItem to="/subscriptions">Real-time</MobileNavItem>
            <MobileNavItem to="/concepts">Concepts</MobileNavItem>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/concepts" element={<ConceptsPage />} />
        </Routes>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">Built with React, Apollo Client, and GraphQL</p>
            <p className="text-xs mt-2">A comprehensive demonstration of all GraphQL concepts</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg font-medium transition-colors ${
          isActive ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

function MobileNavItem({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg font-medium whitespace-nowrap text-sm transition-colors ${
          isActive ? 'bg-primary-100 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default App;
