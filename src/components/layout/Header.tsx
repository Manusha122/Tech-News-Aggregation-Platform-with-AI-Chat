import React from 'react';
import { Search, Moon, Sun, Menu, MessageCircle, Bookmark, TrendingUp, RefreshCw } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useRealTimeNews } from '../../hooks/useRealTimeNews';

const Header: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { refreshNews, isLoading } = useRealTimeNews();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value });
  };

  const handleRefresh = () => {
    refreshNews();
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                TechNews AI
              </h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, topics, or keywords..."
                value={state.searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                         bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className={`p-2 rounded-md transition-colors ${
                isLoading 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
              title="Refresh news"
            >
              <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            
            <button
              onClick={() => dispatch({ type: 'TOGGLE_CHAT' })}
              className={`p-2 rounded-md transition-colors ${
                state.chatOpen 
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              <MessageCircle className="h-5 w-5" />
            </button>
            
            <button
              onClick={() => dispatch({ type: 'TOGGLE_BOOKMARKS' })}
              className={`p-2 rounded-md transition-colors ${
                state.showBookmarks
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
              title="View Bookmarks"
            >
              <Bookmark className={`h-5 w-5 ${state.showBookmarks ? 'fill-current' : ''}`} />
            </button>
            
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 
                       text-gray-600 dark:text-gray-400 transition-colors"
              title={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {state.darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;