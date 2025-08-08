import React from 'react';
import { FileText, MessageCircle, Bookmark, TrendingUp, Clock } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import LiveIndicator from '../ui/LiveIndicator';

const StatsOverview: React.FC = () => {
  const { state } = useAppContext();

  const getArticlesByCategory = () => {
    const categories = ['AI/ML', 'Startups', 'Cybersecurity', 'Mobile', 'Web3', 'Cloud', 'DevTools', 'Hardware'];
    return categories.map(category => ({
      category,
      count: state.articles.filter(article => article.category === category).length
    }));
  };

  const categoryStats = getArticlesByCategory();
  const totalArticles = state.articles.length;
  const recentArticles = state.articles.filter(article => {
    const articleDate = new Date(article.publishedAt);
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return articleDate > oneDayAgo;
  }).length;

  const stats = [
    {
      name: 'Total Articles',
      value: totalArticles,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
    },
    {
      name: 'Today\'s Articles',
      value: recentArticles,
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900',
    },
    {
      name: 'AI Conversations',
      value: Math.floor(state.chatMessages.length / 2),
      icon: MessageCircle,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900',
    },
    {
      name: 'Bookmarked',
      value: state.bookmarkedArticles.length,
      icon: Bookmark,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
    },
  ];

  return (
    <div className="mb-8">
      {/* Live Status */}
      <div className="mb-4 flex items-center justify-between">
        <LiveIndicator 
          isLive={!state.loading} 
          lastUpdate={state.articles.length > 0 ? new Date(state.articles[0].publishedAt) : undefined}
        />
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Auto-refresh every 5 minutes
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="flex items-center">
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.name}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
          Articles by Category
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoryStats.map((stat) => (
            <div key={stat.category} className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.count}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {stat.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;