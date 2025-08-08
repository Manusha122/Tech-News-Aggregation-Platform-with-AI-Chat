import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';
import { useAIChat } from '../../hooks/useAIChat';

const ChatPanel: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { messages, isTyping, sendMessage, clearChat } = useAIChat();
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isTyping) return;

    await sendMessage(inputMessage);
    setInputMessage('');
  };

  const handleClose = () => {
    dispatch({ type: 'TOGGLE_CHAT' });
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const quickQuestions = [
    "Summarize this article",
    "What are the key implications?",
    "How does this compare to similar news?",
    "What's the competitive landscape?",
    "Explain the technical details"
  ];

  return (
    <div
      className={`fixed right-0 top-0 h-full w-96 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 
                 transform transition-transform duration-300 ease-in-out z-40 ${
                   state.chatOpen ? 'translate-x-0' : 'translate-x-full'
                 }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <Bot className="h-6 w-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">AI Assistant</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={clearChat}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 
                       transition-colors"
            >
              Clear
            </button>
            <button
              onClick={handleClose}
              className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Current Article Context */}
        {state.selectedArticle && (
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-start space-x-2">
              <Sparkles className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  Discussing: {state.selectedArticle.title}
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                  {state.selectedArticle.source} • {state.selectedArticle.category}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              {state.selectedArticle ? (
                <>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    AI Assistant Ready
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    Ask me anything about the selected article!
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
                    {quickQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setInputMessage(question)}
                        className="block w-full text-left p-2 text-sm bg-gray-100 dark:bg-gray-800 
                                 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 
                                 dark:hover:bg-gray-700 transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Select an Article
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Choose any article from the news feed to start an AI-powered discussion about it.
                  </p>
                </>
              )}
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.type === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.type === 'ai' && (
                <div className="flex-shrink-0">
                  <Bot className="h-6 w-6 text-blue-600" />
                </div>
              )}
              
              <div
                className={`max-w-xs lg:max-w-sm px-4 py-2 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                }`}
              >
                <div className={`text-sm whitespace-pre-wrap ${
                  message.type === 'ai' ? 'prose prose-sm dark:prose-invert max-w-none' : ''
                }`}>
                  {message.content}
                </div>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' 
                    ? 'text-blue-100' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>

              {message.type === 'user' && (
                <div className="flex-shrink-0">
                  <User className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start space-x-3">
              <Bot className="h-6 w-6 text-blue-600 flex-shrink-0" />
              <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={state.selectedArticle ? "Ask about this article..." : "Select an article first..."}
              disabled={!state.selectedArticle || isTyping}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed
                       placeholder-gray-500 dark:placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || !state.selectedArticle || isTyping}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                       disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors
                       flex items-center space-x-2"
            >
              {isTyping ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;