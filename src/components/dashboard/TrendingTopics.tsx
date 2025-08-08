import React from 'react';
import { TrendingUp, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { mockTrendingTopics } from '../../data/mockData';
import { useAppContext } from '../../contexts/AppContext';

const TrendingTopics: React.FC = () => {
  const { dispatch } = useAppContext();

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <ArrowUp className="h-4 w-4 text-green-500" />;
      case 'negative': return <ArrowDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      case 'negative': return 'text-red-500 bg-red-50 dark:bg-red-900/20';
      default: return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
    }
  };

  const handleTopicClick = (topicName: string) => {
    // Map topic names to categories that will find relevant articles
    const categoryMappings: { [key: string]: string } = {
      'Artificial Intelligence': 'AI/ML',
      'Startup Funding': 'Startups',
      'Cybersecurity Threats': 'Cybersecurity',
      'Web3 & Blockchain': 'Web3',
      'Cloud Computing': 'Cloud',
      'Mobile Innovation': 'Mobile'
    };

    const category = categoryMappings[topicName];
    
    // Clear current filters and set category
    dispatch({ type: 'SET_SHOW_BOOKMARKS', payload: false });
    dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
    dispatch({ type: 'SET_TIME_FILTER', payload: 'all' });
    
    if (category) {
      dispatch({ type: 'SET_CATEGORY', payload: category as any });
    } else {
      // Fallback to search if no category mapping
      dispatch({ type: 'SET_CATEGORY', payload: 'all' });
      dispatch({ type: 'SET_SEARCH_QUERY', payload: topicName.toLowerCase() });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="h-6 w-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Trending Topics</h2>
      </div>

      <div className="space-y-3">
        {mockTrendingTopics.map((topic, index) => (
          <div
            key={topic.id}
            onClick={() => handleTopicClick(topic.name)}
            className="group relative bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 
                     hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer 
                     transition-all duration-200 hover:shadow-md border border-transparent
                     hover:border-gray-200 dark:hover:border-gray-600"
          >
            {/* Rank Badge */}
            <div className="absolute top-3 left-3 flex items-center justify-center w-6 h-6 
                          bg-blue-600 text-white rounded-full text-xs font-bold">
              {index + 1}
            </div>

            {/* Content */}
            <div className="ml-10">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight
                             group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {topic.name}
                </h3>
                
                {/* Sentiment Badge */}
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
                               ${getSentimentColor(topic.sentiment)}`}>
                  {getSentimentIcon(topic.sentiment)}
                  <span className="capitalize">{topic.sentiment}</span>
                </div>
              </div>

              {/* Article Count */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {topic.count} articles
                </p>
                
                {/* Click indicator */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                    Click to explore →
                  </span>
                </div>
              </div>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 
                          rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Click on any topic to filter articles by category
        </p>
      </div>
    </div>
  );
};

export default TrendingTopics;