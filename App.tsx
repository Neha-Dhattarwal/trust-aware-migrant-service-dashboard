
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Trust from './pages/Trust';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LANDING);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const renderPage = () => {
    switch (currentPage) {
      case Page.LANDING:
        return <Landing onStart={setCurrentPage} isDarkMode={isDarkMode} />;
      case Page.DASHBOARD:
        return <Dashboard isDarkMode={isDarkMode} />;
      case Page.ANALYTICS:
        return <Analytics isDarkMode={isDarkMode} />;
      case Page.TRUST:
        return <Trust isDarkMode={isDarkMode} />;
      default:
        return <Landing onStart={setCurrentPage} isDarkMode={isDarkMode} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      setPage={setCurrentPage} 
      isDarkMode={isDarkMode} 
      toggleDarkMode={toggleDarkMode}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;
