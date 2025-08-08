import React from 'react';
import { X, TrendingUp, Clock, Calendar, Star } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { Category, TimeFilter, SortOption } from '../../types';
import { mockTrendingTopics } from '../../data/mockData';

const Sidebar: React.FC = () => {
  const { state, dispatch } = useAppContext();

  const categories: (Category | 'all')[] = [
    'all', 'AI/ML', 'Startups', 'Cybersecurity', 'Mobile', 'Web3', 'Cloud', 'DevTools', 'Hardware'
  ];

  const timeFilters: { value: TimeFilter; label: string }[] = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
  ];

  const sortOptions: { value: SortOption; label: string; icon: React.ReactNode }[] = [
    { value: 'latest', label: 'Latest', icon: <Clock className="h-4 w-4" /> },
    { value: 'trending', label: 'Trending', icon: <TrendingUp className="h-4 w-4" /> },
    { value: 'popular', label: 'Popular', icon: <Star className="h-4 w-4" /> },
  ];

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 dark:text-green-400';
      case 'negative': return 'text-red-600 dark:text-red-400';
      default: return 'text-yellow-600 dark:text-yellow-400';
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {state.sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-gray-900 border-r 
                   border-gray-200 dark:border-gray-700 transform transition-transform duration-200 ease-in-out
                   lg:translate-x-0 lg:static lg:inset-0 ${
                     state.sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                   }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h2>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Sort Options */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Sort By</h3>
              <div className="space-y-2">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => dispatch({ type: 'SET_SORT_OPTION', payload: option.value })}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      state.sortOption === option.value
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Filters */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Time Range</h3>
              <div className="space-y-2">
                {timeFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => dispatch({ type: 'SET_TIME_FILTER', payload: filter.value })}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      state.timeFilter === filter.value
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Calendar className="h-4 w-4" />
                    <span>{filter.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      dispatch({ type: 'SET_CATEGORY', payload: category });
                      dispatch({ type: 'SET_SHOW_BOOKMARKS', payload: false });
                    }}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      state.selectedCategory === category
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    {category === 'all' ? 'All Categories' : category}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Trending Topics</h3>
              <div className="space-y-3">
                {mockTrendingTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                        {topic.name}
                      </h4>
                      <span className={`text-xs ${getSentimentColor(topic.sentiment)}`}>
                        {topic.sentiment}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {topic.count} articles
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;