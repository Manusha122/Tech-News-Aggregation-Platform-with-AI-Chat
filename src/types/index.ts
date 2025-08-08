export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  source: string;
  author: string;
  publishedAt: string;
  category: Category;
  tags: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  readTime: number;
  url: string;
  bookmarked?: boolean;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  articleContext?: string;
}

export interface TrendingTopic {
  id: string;
  name: string;
  count: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  articles: Article[];
}

export type Category = 
  | 'AI/ML' 
  | 'Startups' 
  | 'Cybersecurity' 
  | 'Mobile' 
  | 'Web3' 
  | 'Cloud' 
  | 'DevTools' 
  | 'Hardware'
  | 'General';

export type TimeFilter = 'today' | 'week' | 'month' | 'all';

export type SortOption = 'latest' | 'trending' | 'popular';