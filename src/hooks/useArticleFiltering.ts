import { useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Article } from '../types';

export const useArticleFiltering = () => {
  const { state, dispatch } = useAppContext();
  const { articles, searchQuery, selectedCategory, timeFilter, sortOption, showBookmarks, bookmarkedArticles } = state;

  useEffect(() => {
    // If showing bookmarks, start with bookmarked articles, otherwise use all articles
    let filtered = showBookmarks ? [...bookmarkedArticles] : [...articles];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query)) ||
        article.source.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    // Apply time filter
    if (timeFilter !== 'all') {
      const now = new Date();
      let filterDate = new Date();
      
      switch (timeFilter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0); // Start of today
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          filterDate.setHours(0, 0, 0, 0);
          break;
        default:
          filterDate = new Date(0); // Beginning of time for 'all'
      }
      
      filtered = filtered.filter(article => {
        const articleDate = new Date(article.publishedAt);
        return articleDate >= filterDate;
      });
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortOption) {
        case 'latest':
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        
        case 'trending':
          // Enhanced trending algorithm
          const getTrendingScore = (article: Article) => {
            const now = new Date().getTime();
            const publishTime = new Date(article.publishedAt).getTime();
            const hoursOld = (now - publishTime) / (1000 * 60 * 60);
            
            // Base score from sentiment
            let score = 0;
            if (article.sentiment === 'positive') score += 3;
            else if (article.sentiment === 'neutral') score += 1;
            else score -= 1; // negative sentiment
            
            // Boost recent articles
            if (hoursOld < 24) score += 2;
            else if (hoursOld < 72) score += 1;
            
            // Boost based on category popularity
            const popularCategories = ['AI/ML', 'Startups', 'Web3'];
            if (popularCategories.includes(article.category)) score += 1;
            
            // Decay score over time
            score = score / Math.max(1, hoursOld / 24);
            
            return score;
          };
          
          return getTrendingScore(b) - getTrendingScore(a);
        
        case 'popular':
          // Enhanced popularity algorithm
          const getPopularityScore = (article: Article) => {
            let score = 0;
            
            // Read time factor (longer articles might be more substantial)
            score += article.readTime * 0.5;
            
            // Sentiment boost
            if (article.sentiment === 'positive') score += 2;
            else if (article.sentiment === 'neutral') score += 1;
            
            // Source credibility (mock scoring)
            const credibleSources = ['TechCrunch', 'Wired', 'The Verge', 'Apple Insider'];
            if (credibleSources.includes(article.source)) score += 1.5;
            
            // Tag relevance (more tags = more comprehensive)
            score += article.tags.length * 0.3;
            
            // Recent boost for popularity
            const hoursOld = (new Date().getTime() - new Date(article.publishedAt).getTime()) / (1000 * 60 * 60);
            if (hoursOld < 48) score += 1;
            
            return score;
          };
          
          return getPopularityScore(b) - getPopularityScore(a);
        
        default:
          return 0;
      }
    });

    dispatch({ type: 'SET_FILTERED_ARTICLES', payload: filtered });
  }, [articles, searchQuery, selectedCategory, timeFilter, sortOption, showBookmarks, bookmarkedArticles, dispatch]);

  return state.filteredArticles;
};