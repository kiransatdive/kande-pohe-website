import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingChatButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[9999] transition-transform duration-300 transform hover:-translate-y-1">
      <button 
        className="bg-brand-primary hover:bg-brand-primary-hover text-white flex items-center gap-2 px-6 py-3 rounded-full shadow-xl hover:shadow-2xl transition-colors cursor-pointer"
        aria-label="Chat with us"
      >
        <MessageCircle className="w-6 h-6" strokeWidth={2.5} />
        <span className="font-bold text-lg">Chat</span>
      </button>

      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsVisible(false);
        }}
        className="absolute -top-2 -right-2 bg-white text-gray-500 hover:text-red-500 rounded-full p-1 shadow-md border border-gray-200 transition-colors z-10 cursor-pointer"
        aria-label="Close chat button"
      >
        <X className="w-4 h-4" strokeWidth={3} />
      </button>
    </div>
  );
};

export default FloatingChatButton;
