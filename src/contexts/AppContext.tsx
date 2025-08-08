import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Article, ChatMessage, Category, TimeFilter, SortOption } from '../types';
import { mockArticles } from '../data/mockData';

interface AppState {
  articles: Article[];
  filteredArticles: Article[];
  selectedArticle: Article | null;
  bookmarkedArticles: Article[];
  chatMessages: ChatMessage[];
  searchQuery: string;
  selectedCategory: Category | 'all';
  timeFilter: TimeFilter;
  sortOption: SortOption;
  darkMode: boolean;
  sidebarOpen: boolean;
  chatOpen: boolean;
  loading: boolean;
  showBookmarks: boolean;
}

type AppAction = 
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'SET_FILTERED_ARTICLES'; payload: Article[] }
  | { type: 'SET_SELECTED_ARTICLE'; payload: Article | null }
  | { type: 'TOGGLE_BOOKMARK'; payload: string }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'CLEAR_CHAT' }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_CATEGORY'; payload: Category | 'all' }
  | { type: 'SET_TIME_FILTER'; payload: TimeFilter }
  | { type: 'SET_SORT_OPTION'; payload: SortOption }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'TOGGLE_CHAT' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'TOGGLE_BOOKMARKS' }
  | { type: 'SET_SHOW_BOOKMARKS'; payload: boolean };

const initialState: AppState = {
  articles: mockArticles,
  filteredArticles: mockArticles,
  selectedArticle: null,
  bookmarkedArticles: [],
  chatMessages: [],
  searchQuery: '',
  selectedCategory: 'all',
  timeFilter: 'all',
  sortOption: 'latest',
  darkMode: false,
  sidebarOpen: false,
  chatOpen: false,
  loading: false,
  showBookmarks: false,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_ARTICLES':
      return { ...state, articles: action.payload };
    case 'SET_FILTERED_ARTICLES':
      return { ...state, filteredArticles: action.payload };
    case 'SET_SELECTED_ARTICLE':
      return { ...state, selectedArticle: action.payload };
    case 'TOGGLE_BOOKMARK':
      const articleId = action.payload;
      const article = state.articles.find(a => a.id === articleId);
      if (!article) return state;
      
      const isBookmarked = state.bookmarkedArticles.some(a => a.id === articleId);
      const bookmarkedArticles = isBookmarked
        ? state.bookmarkedArticles.filter(a => a.id !== articleId)
        : [...state.bookmarkedArticles, article];
      
      const updatedArticles = state.articles.map(a => 
        a.id === articleId ? { ...a, bookmarked: !isBookmarked } : a
      );
      
      return { 
        ...state, 
        bookmarkedArticles,
        articles: updatedArticles,
        filteredArticles: state.filteredArticles.map(a => 
          a.id === articleId ? { ...a, bookmarked: !isBookmarked } : a
        )
      };
    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatMessages: [...state.chatMessages, action.payload] };
    case 'CLEAR_CHAT':
      return { ...state, chatMessages: [] };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'SET_TIME_FILTER':
      return { ...state, timeFilter: action.payload };
    case 'SET_SORT_OPTION':
      return { ...state, sortOption: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'TOGGLE_CHAT':
      return { ...state, chatOpen: !state.chatOpen };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'TOGGLE_BOOKMARKS':
      return { ...state, showBookmarks: !state.showBookmarks };
    case 'SET_SHOW_BOOKMARKS':
      return { ...state, showBookmarks: action.payload };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('bookmarkedArticles');
    const savedSortOption = localStorage.getItem('sortOption') as SortOption;
    const savedTimeFilter = localStorage.getItem('timeFilter') as TimeFilter;
    const savedCategory = localStorage.getItem('selectedCategory') as Category | 'all';
    
    if (savedBookmarks) {
      const bookmarks = JSON.parse(savedBookmarks);
      const updatedArticles = state.articles.map(article => ({
        ...article,
        bookmarked: bookmarks.some((b: Article) => b.id === article.id)
      }));
      dispatch({ type: 'SET_ARTICLES', payload: updatedArticles });
    }
    
    if (savedSortOption && ['latest', 'trending', 'popular'].includes(savedSortOption)) {
      dispatch({ type: 'SET_SORT_OPTION', payload: savedSortOption });
    }
    if (savedTimeFilter && ['all', 'today', 'week', 'month'].includes(savedTimeFilter)) {
      dispatch({ type: 'SET_TIME_FILTER', payload: savedTimeFilter });
    }
    if (savedCategory) {
      dispatch({ type: 'SET_CATEGORY', payload: savedCategory });
    }
  }, []);

  // Save bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem('bookmarkedArticles', JSON.stringify(state.bookmarkedArticles));
  }, [state.bookmarkedArticles]);

  // Save filter preferences to localStorage
  useEffect(() => {
    localStorage.setItem('sortOption', state.sortOption);
  }, [state.sortOption]);

  useEffect(() => {
    localStorage.setItem('timeFilter', state.timeFilter);
  }, [state.timeFilter]);

  useEffect(() => {
    localStorage.setItem('selectedCategory', state.selectedCategory);
  }, [state.selectedCategory]);

  // Load dark mode preference
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedDarkMode === null) {
      // No saved preference, use system preference
      if (prefersDark && !state.darkMode) {
        dispatch({ type: 'TOGGLE_DARK_MODE' });
      }
    } else {
      // Use saved preference
      const shouldBeDark = savedDarkMode === 'true';
      if (shouldBeDark !== state.darkMode) {
        dispatch({ type: 'TOGGLE_DARK_MODE' });
      }
    }
  }, []); // Only run once on mount

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', state.darkMode.toString());
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};