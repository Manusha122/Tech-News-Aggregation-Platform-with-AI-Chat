import { useEffect, useCallback } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { newsService } from '../services/newsService';

export const useRealTimeNews = () => {
  const { state, dispatch } = useAppContext();

  const fetchLatestNews = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // You can add your News API key here if you have one
      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      const articles = await newsService.fetchAllArticles(apiKey);
      
      dispatch({ type: 'SET_ARTICLES', payload: articles });
      console.log(`Fetched ${articles.length} articles from live sources`);
    } catch (error) {
      console.error('Failed to fetch news:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [dispatch]);

  const refreshNews = useCallback(() => {
    newsService.clearCache();
    fetchLatestNews();
  }, [fetchLatestNews]);

  // Initial fetch
  useEffect(() => {
    fetchLatestNews();
  }, [fetchLatestNews]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refreshing news...');
      refreshNews();
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [refreshNews]);

  // Refresh when coming back to the tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('Tab became visible, refreshing news...');
        refreshNews();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [refreshNews]);

  return {
    refreshNews,
    isLoading: state.loading,
    articlesCount: state.articles.length
  };
};