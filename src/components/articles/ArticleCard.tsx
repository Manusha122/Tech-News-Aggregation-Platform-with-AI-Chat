import React from 'react';
import { Clock, Bookmark, ExternalLink, MessageCircle, TrendingUp } from 'lucide-react';
import { Article } from '../../types';
import { useAppContext } from '../../contexts/AppContext';

interface ArticleCardProps {
  article: Article;
  onClick?: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  const { dispatch } = useAppContext();

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: article.id });
  };

  const handleDiscuss = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'SET_SELECTED_ARTICLE', payload: article });
    dispatch({ type: 'TOGGLE_CHAT' });
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'negative': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'AI/ML': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Startups': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Cybersecurity': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Mobile': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Web3': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Cloud': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
      'DevTools': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
      'Hardware': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <article
      onClick={onClick}
      className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700
                hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-200 
                cursor-pointer overflow-hidden"
    >
      {/* Article Image */}
      <div className="aspect-video bg-gray-100 dark:bg-gray-700 overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
      </div>

      <div className="p-5">
        {/* Header with Category and Sentiment */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(article.category)}`}>
              {article.category}
            </span>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSentimentColor(article.sentiment)}`}>
              {article.sentiment}
            </span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="h-3 w-3" />
            <span>{article.readTime} min</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 
                      group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {article.title}
        </h2>

        {/* Summary */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
          {article.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 
                       rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="font-medium">{article.source}</span>
            <span>•</span>
            <span>{formatTimeAgo(article.publishedAt)}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleDiscuss}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 
                       text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400
                       transition-colors"
              title="Discuss with AI"
            >
              <MessageCircle className="h-4 w-4" />
            </button>

            <button
              onClick={handleBookmark}
              className={`p-2 rounded-md transition-colors ${
                article.bookmarked
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
              title={article.bookmarked ? "Remove bookmark" : "Bookmark article"}
            >
              <Bookmark className={`h-4 w-4 ${article.bookmarked ? 'fill-current' : ''}`} />
            </button>

            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 
                       text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400
                       transition-colors"
              title="Open original article"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;