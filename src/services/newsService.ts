import Parser from 'rss-parser';
import axios from 'axios';
import { Article, Category } from '../types';

const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail', 'enclosure']
  }
});

// RSS Feed Sources
const RSS_FEEDS = {
  'AI/ML': [
    'https://feeds.feedburner.com/oreilly/radar',
    'https://machinelearningmastery.com/feed/',
    'https://www.artificialintelligence-news.com/feed/',
    'https://venturebeat.com/ai/feed/',
  ],
  'Startups': [
    'https://feeds.feedburner.com/techcrunch/startups',
    'https://angel.co/feed',
    'https://www.entrepreneur.com/latest.rss',
    'https://feeds.feedburner.com/venturebeat/SZYF',
  ],
  'Cybersecurity': [
    'https://feeds.feedburner.com/TheHackersNews',
    'https://krebsonsecurity.com/feed/',
    'https://www.bleepingcomputer.com/feed/',
    'https://threatpost.com/feed/',
  ],
  'Mobile': [
    'https://www.androidcentral.com/rss',
    'https://9to5mac.com/feed/',
    'https://www.phonearena.com/rss',
    'https://www.gsmarena.com/rss-news-reviews.php3',
  ],
  'Web3': [
    'https://cointelegraph.com/rss',
    'https://decrypt.co/feed',
    'https://www.coindesk.com/arc/outboundfeeds/rss/',
    'https://blockworks.co/feed/',
  ],
  'Cloud': [
    'https://aws.amazon.com/blogs/aws/feed/',
    'https://azure.microsoft.com/en-us/blog/feed/',
    'https://cloud.google.com/blog/rss',
    'https://www.docker.com/blog/feed/',
  ],
  'DevTools': [
    'https://github.blog/feed/',
    'https://stackoverflow.blog/feed/',
    'https://dev.to/feed',
    'https://www.smashingmagazine.com/feed/',
  ],
  'Hardware': [
    'https://www.anandtech.com/rss/',
    'https://www.tomshardware.com/feeds/all',
    'https://arstechnica.com/gadgets/feed/',
    'https://www.theverge.com/rss/index.xml',
  ],
  'General': [
    'https://feeds.feedburner.com/techcrunch/',
    'https://www.wired.com/feed/rss',
    'https://rss.cnn.com/rss/edition.rss',
    'https://feeds.feedburner.com/venturebeat/SZYF',
  ]
};

// News API endpoints (free tiers)
const NEWS_APIS = {
  newsapi: 'https://newsapi.org/v2/everything',
  gnews: 'https://gnews.io/api/v4/search',
  currents: 'https://api.currentsapi.services/v1/search'
};

// CORS proxy for RSS feeds
const CORS_PROXY = 'https://api.allorigins.win/raw?url=';

class NewsService {
  private cache: Map<string, { data: Article[]; timestamp: number }> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  async fetchRSSFeed(url: string): Promise<any[]> {
    try {
      const proxyUrl = `${CORS_PROXY}${encodeURIComponent(url)}`;
      const feed = await parser.parseURL(proxyUrl);
      return feed.items || [];
    } catch (error) {
      console.warn(`Failed to fetch RSS from ${url}:`, error);
      return [];
    }
  }

  async fetchNewsAPI(category: string, apiKey?: string): Promise<any[]> {
    if (!apiKey) return [];
  const currentsApiKey = import.meta.env.VITE_CURRENTS_API_KEY;
    try {
      const categoryKeywords = this.getCategoryKeywords(category);
      const currentsResponse = await axios.get('https://api.currentsapi.services/v1/latest-news', {
        params: {
          q: categoryKeywords,
          sortBy: 'publishedAt',
          language: 'en',
          pageSize: 20,
          apiKey: apiKey
        }
      });
      return response.data.articles || [];
    } catch (error) {
      console.warn('NewsAPI fetch failed:', error);
      return [];
    }
  }

  getCategoryKeywords(category: Category | 'General'): string {
    const keywords = {
      'AI/ML': 'artificial intelligence OR machine learning OR AI OR ML OR neural networks',
      'Startups': 'startup OR funding OR venture capital OR seed round OR IPO',
      'Cybersecurity': 'cybersecurity OR security breach OR hacking OR malware OR data breach',
      'Mobile': 'mobile OR smartphone OR iOS OR Android OR app development',
      'Web3': 'blockchain OR cryptocurrency OR bitcoin OR ethereum OR NFT OR DeFi',
      'Cloud': 'cloud computing OR AWS OR Azure OR Google Cloud OR serverless',
      'DevTools': 'developer tools OR programming OR software development OR coding',
      'Hardware': 'hardware OR processors OR chips OR semiconductors OR electronics',
      'General': 'technology OR tech OR innovation OR digital'
    };
    return keywords[category] || keywords['General'];
  }

  parseRSSItem(item: any, category: Category): Article {
    const getImageUrl = () => {
      if (item['media:content'] && item['media:content']['$'] && item['media:content']['$'].url) {
        return item['media:content']['$'].url;
      }
      if (item['media:thumbnail'] && item['media:thumbnail']['$'] && item['media:thumbnail']['$'].url) {
        return item['media:thumbnail']['$'].url;
      }
      if (item.enclosure && item.enclosure.url && item.enclosure.type?.startsWith('image/')) {
        return item.enclosure.url;
      }
      // Fallback to category-specific stock images
      const stockImages = {
        'AI/ML': 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Startups': 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Cybersecurity': 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Mobile': 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Web3': 'https://images.pexels.com/photos/7567482/pexels-photo-7567482.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Cloud': 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
        'DevTools': 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
        'Hardware': 'https://images.pexels.com/photos/8960453/pexels-photo-8960453.jpeg?auto=compress&cs=tinysrgb&w=800'
      };
      return stockImages[category] || 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800';
    };

    const cleanText = (text: string) => {
      return text?.replace(/<[^>]*>/g, '').trim() || '';
    };

    const generateSentiment = (): 'positive' | 'neutral' | 'negative' => {
      const title = item.title?.toLowerCase() || '';
      const content = item.contentSnippet?.toLowerCase() || '';
      const text = `${title} ${content}`;
      
      const positiveWords = ['breakthrough', 'innovation', 'success', 'growth', 'launch', 'funding', 'partnership'];
      const negativeWords = ['breach', 'hack', 'vulnerability', 'attack', 'failure', 'shutdown', 'lawsuit'];
      
      const positiveCount = positiveWords.filter(word => text.includes(word)).length;
      const negativeCount = negativeWords.filter(word => text.includes(word)).length;
      
      if (positiveCount > negativeCount) return 'positive';
      if (negativeCount > positiveCount) return 'negative';
      return 'neutral';
    };

    const extractTags = (): string[] => {
      const title = item.title?.toLowerCase() || '';
      const content = item.contentSnippet?.toLowerCase() || '';
      const text = `${title} ${content}`;
      
      const commonTags = {
        'AI/ML': ['AI', 'Machine Learning', 'Neural Networks', 'Deep Learning'],
        'Startups': ['Funding', 'Venture Capital', 'IPO', 'Series A'],
        'Cybersecurity': ['Security', 'Privacy', 'Encryption', 'Vulnerability'],
        'Mobile': ['iOS', 'Android', 'Mobile App', 'Smartphone'],
        'Web3': ['Blockchain', 'Cryptocurrency', 'NFT', 'DeFi'],
        'Cloud': ['AWS', 'Azure', 'Google Cloud', 'Serverless'],
        'DevTools': ['GitHub', 'API', 'Framework', 'Open Source'],
        'Hardware': ['Processor', 'Chip', 'Semiconductor', 'Electronics']
      };
      
      const categoryTags = commonTags[category] || [];
      return categoryTags.filter(tag => text.includes(tag.toLowerCase())).slice(0, 3);
    };

    return {
      id: `${category}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: cleanText(item.title) || 'Untitled Article',
      summary: cleanText(item.contentSnippet || item.summary || item.description) || 'No summary available.',
      content: cleanText(item.content || item.description || item.contentSnippet) || 'Full content not available.',
      imageUrl: getImageUrl(),
      source: item.creator || item.author || 'Unknown Source',
      author: item.creator || item.author || 'Unknown Author',
      publishedAt: item.pubDate || item.isoDate || new Date().toISOString(),
      category,
      tags: extractTags(),
      sentiment: generateSentiment(),
      readTime: Math.ceil((cleanText(item.content || item.description || '').length / 200)) || 3,
      url: item.link || item.guid || '#',
      bookmarked: false
    };
  }

  async fetchCategoryArticles(category: Category | 'General', apiKey?: string): Promise<Article[]> {
    const cacheKey = `${category}-${apiKey ? 'api' : 'rss'}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    const articles: Article[] = [];
    const feeds = RSS_FEEDS[category] || RSS_FEEDS['General'];

    // Fetch from RSS feeds
    const rssPromises = feeds.map(async (feedUrl) => {
      const items = await this.fetchRSSFeed(feedUrl);
      return items.slice(0, 5).map(item => this.parseRSSItem(item, category as Category));
    });

    // Fetch from News API if key provided
    if (apiKey) {
      const apiArticles = await this.fetchNewsAPI(category, apiKey);
      articles.push(...apiArticles.slice(0, 10).map(item => this.parseNewsAPIItem(item, category as Category)));
    }

    const rssResults = await Promise.allSettled(rssPromises);
    rssResults.forEach(result => {
      if (result.status === 'fulfilled') {
        articles.push(...result.value);
      }
    });

    // Ensure minimum 10 articles per category
    const uniqueArticles = this.deduplicateArticles(articles);
    const finalArticles = uniqueArticles.slice(0, 20); // Limit to 20 per category

    // If we don't have enough articles, generate some mock ones
    if (finalArticles.length < 10) {
      const mockArticles = this.generateMockArticles(category as Category, 10 - finalArticles.length);
      finalArticles.push(...mockArticles);
    }

    this.cache.set(cacheKey, { data: finalArticles, timestamp: Date.now() });
    return finalArticles;
  }

  parseNewsAPIItem(item: any, category: Category): Article {
    return {
      id: `api-${category}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: item.title || 'Untitled Article',
      summary: item.description || 'No summary available.',
      content: item.content || item.description || 'Full content not available.',
      imageUrl: item.urlToImage || `https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800`,
      source: item.source?.name || 'Unknown Source',
      author: item.author || 'Unknown Author',
      publishedAt: item.publishedAt || new Date().toISOString(),
      category,
      tags: [category],
      sentiment: 'neutral' as const,
      readTime: Math.ceil((item.content?.length || 500) / 200) || 3,
      url: item.url || '#',
      bookmarked: false
    };
  }

  deduplicateArticles(articles: Article[]): Article[] {
    const seen = new Set();
    return articles.filter(article => {
      const key = article.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  generateMockArticles(category: Category, count: number): Article[] {
    const mockTitles = {
      'AI/ML': [
        'New AI Model Achieves Human-Level Performance',
        'Machine Learning Breakthrough in Healthcare',
        'OpenAI Releases Advanced Language Model',
        'AI Startup Raises $100M Series B',
        'Neural Networks Show Promise in Drug Discovery'
      ],
      'Startups': [
        'Fintech Startup Disrupts Traditional Banking',
        'EdTech Company Secures Major Funding Round',
        'SaaS Startup Reaches Unicorn Status',
        'Healthtech Innovation Transforms Patient Care',
        'Climate Tech Startup Attracts Investors'
      ],
      'Cybersecurity': [
        'Major Security Vulnerability Discovered',
        'New Encryption Standard Announced',
        'Cybersecurity Firm Prevents Major Attack',
        'Zero-Day Exploit Patched by Vendors',
        'Security Researchers Find Critical Flaw'
      ]
    };

    const titles = mockTitles[category] || mockTitles['AI/ML'];
    const articles: Article[] = [];

    for (let i = 0; i < count; i++) {
      const title = titles[i % titles.length];
      articles.push({
        id: `mock-${category}-${Date.now()}-${i}`,
        title: `${title} - ${new Date().toLocaleDateString()}`,
        summary: `This is a generated article about ${category.toLowerCase()} to ensure minimum content availability.`,
        content: `Detailed content about ${title.toLowerCase()}. This article provides comprehensive coverage of the latest developments in ${category}.`,
        imageUrl: `https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800`,
        source: 'Tech News Network',
        author: 'News Bot',
        publishedAt: new Date().toISOString(),
        category,
        tags: [category, 'Technology', 'Innovation'],
        sentiment: 'neutral' as const,
        readTime: 3,
        url: '#',
        bookmarked: false
      });
    }

    return articles;
  }

  async fetchAllArticles(apiKey?: string): Promise<Article[]> {
    const categories: (Category | 'General')[] = ['AI/ML', 'Startups', 'Cybersecurity', 'Mobile', 'Web3', 'Cloud', 'DevTools', 'Hardware', 'General'];
    
    const promises = categories.map(category => this.fetchCategoryArticles(category, apiKey));
    const results = await Promise.allSettled(promises);
    
    const allArticles: Article[] = [];
    results.forEach(result => {
      if (result.status === 'fulfilled') {
        allArticles.push(...result.value);
      }
    });

    // Sort by publication date (newest first)
    return allArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  clearCache(): void {
    this.cache.clear();
  }
}

export const newsService = new NewsService();