import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface LiveIndicatorProps {
  isLive: boolean;
  lastUpdate?: Date;
}

const LiveIndicator: React.FC<LiveIndicatorProps> = ({ isLive, lastUpdate }) => {
  const formatLastUpdate = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex items-center space-x-2 text-sm">
      <div className="flex items-center space-x-1">
        {isLive ? (
          <>
            <div className="relative">
              <Wifi className="h-4 w-4 text-green-600" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <span className="text-green-600 font-medium">Live</span>
          </>
        ) : (
          <>
            <WifiOff className="h-4 w-4 text-gray-400" />
            <span className="text-gray-400">Offline</span>
          </>
        )}
      </div>
      {lastUpdate && (
        <span className="text-gray-500 dark:text-gray-400">
          • Updated {formatLastUpdate(lastUpdate)}
        </span>
      )}
    </div>
  );
};

export default LiveIndicator;