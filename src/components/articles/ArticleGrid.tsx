import React from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { useArticleFiltering } from '../../hooks/useArticleFiltering';
import ArticleCard from './ArticleCard';
import EmptyState from '../ui/EmptyState';
import LoadingSpinner from '../ui/LoadingSpinner';

const ArticleGrid: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const filteredArticles = useArticleFiltering();

  const handleArticleClick = (article: any) => {
    dispatch({ type: 'SET_SELECTED_ARTICLE', payload: article });
  };

  if (state.loading) {
    return <LoadingSpinner />;
  }

  if (filteredArticles.length === 0) {
    if (state.showBookmarks) {
      return (
        <EmptyState
          title="No bookmarked articles"
          description="You haven't bookmarked any articles yet. Click the bookmark icon on any article to save it for later."
          action={
            <button
              onClick={() => dispatch({ type: 'SET_SHOW_BOOKMARKS', payload: false })}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse Articles
            </button>
          }
        />
      );
    }

    return (
      <EmptyState
        title="No articles found"
        description="Try adjusting your filters or search query to find more articles."
        action={
          <button
            onClick={() => {
              dispatch({ type: 'SET_SEARCH_QUERY', payload: '' });
              dispatch({ type: 'SET_CATEGORY', payload: 'all' });
              dispatch({ type: 'SET_TIME_FILTER', payload: 'all' });
              dispatch({ type: 'SET_SHOW_BOOKMARKS', payload: false });
            }}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {filteredArticles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onClick={() => handleArticleClick(article)}
        />
      ))}
    </div>
  );
};

export default ArticleGrid;