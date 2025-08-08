import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { useRealTimeNews } from './hooks/useRealTimeNews';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import ArticleGrid from './components/articles/ArticleGrid';
import ArticleModal from './components/articles/ArticleModal';
import ChatPanel from './components/chat/ChatPanel';
import StatsOverview from './components/dashboard/StatsOverview';
import TrendingTopics from './components/dashboard/TrendingTopics';
import { useAppContext } from './contexts/AppContext';

const AppContent: React.FC = () => {
  const { state } = useAppContext();
  
  // Initialize real-time news updates
  useRealTimeNews();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className={`flex-1 transition-all duration-200 ${state.chatOpen ? 'mr-96' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <StatsOverview />
            
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              <div className="xl:col-span-3">
                <div className="mb-6">
                  {state.showBookmarks ? (
                    <>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Bookmarked Articles
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Your saved articles for later reading
                      </p>
                    </>
                  ) : (
                    <>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Latest Tech News
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Stay updated with the latest developments in technology
                      </p>
                    </>
                  )}
                </div>
                <ArticleGrid />
              </div>
              
              <div className="xl:col-span-1">
                <TrendingTopics />
              </div>
            </div>
          </div>
        </main>
      </div>

      <ArticleModal />
      <ChatPanel />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;