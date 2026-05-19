import { useState } from 'react';
import { AppLayout } from './layouts/AppLayout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [initialPage, setInitialPage] = useState('dashboard');

  const handleNavigate = (page: string) => {
    if (page === 'landing') {
      setCurrentView('landing');
    } else if (page === 'login') {
      setCurrentView('login');
    } else if (page === 'dashboard' || page === 'loan' || page === 'risk-analysis') {
      setInitialPage(page);
      setCurrentView('app');
    }
  };

  if (currentView === 'landing') {
    return <Landing onNavigate={handleNavigate} />;
  }

  if (currentView === 'login') {
    return <Login onNavigate={handleNavigate} />;
  }

  return <AppLayout initialPage={initialPage} />;
}