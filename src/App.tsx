import React from 'react';
import AppRoutes from './app/AppRoutes';
import FloatingChatButton from './components/FloatingChatButton';

const App: React.FC = () => {
  return (
    <div className="app-root relative">
      <AppRoutes />
      <FloatingChatButton />
    </div>
  );
};

export default App;
