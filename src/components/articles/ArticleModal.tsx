import React from 'react';
import { X, Clock, ExternalLink, Bookmark, MessageCircle, Calendar, User } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const ArticleModal: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { selectedArticle: article } = state;

  if (!article) return null;

  const handleClose = () => {
    dispatch({ type: 'SET_SELECTED_ARTICLE', payload: null });
  };

  const handleBookmark = () => {
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: article.id });
  };

  const handleDiscuss = () => {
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`fixed inset-0 overflow-y-auto ${state.chatOpen ? 'z-40' : 'z-50'}`}>
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-black bg-opacity-50"
          onClick={handleClose}
        />

        {/* Modal panel */}
        <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all 
                       transform bg-white dark:bg-gray-900 shadow-xl rounded-2xl">
          {/* Header */}
          <div className="relative">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 text-white rounded-full 
                       hover:bg-opacity-70 transition-all"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Article metadata overlay */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getSentimentColor(article.sentiment)}`}>
                  {article.sentiment}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {article.title}
              </h1>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Article info */}
            <div className="flex flex-wrap items-center justify-between mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime} min read</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDiscuss}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg 
                           hover:bg-blue-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Discuss with AI</span>
                </button>

                <button
                  onClick={handleBookmark}
                  className={`p-2 rounded-lg transition-colors ${
                    article.bookmarked
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  <Bookmark className={`h-5 w-5 ${article.bookmarked ? 'fill-current' : ''}`} />
                </button>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 
                           hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Summary</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {article.summary}
              </p>
            </div>

            {/* Content */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Full Article</h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {article.content}
                </p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 
                             rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleModal;