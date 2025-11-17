import React, { useState } from 'react';
import { WalletProvider } from './context/WalletContext';
import { ToastProvider } from './context/ToastContext';
import HomeScreen from './screens/HomeScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import DashboardScreen from './screens/DashboardScreen';
import BottomNav from './components/BottomNav';
import ToastContainer from './components/ui/ToastContainer';
import LoginScreen from './screens/LoginScreen';

export type Screen = 'home' | 'history' | 'dashboard' | 'profile';

const AuthenticatedApp: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };
  
  return (
    <WalletProvider>
      <ToastProvider>
        <div className="min-h-screen bg-dark-primary font-sans flex flex-col max-w-lg mx-auto">
          <ToastContainer />
          <main className="flex-grow p-4 pb-24">
            {renderScreen()}
          </main>
          <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
      </ToastProvider>
    </WalletProvider>
  )
}


const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  if(!isAuthenticated) {
    return <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return <AuthenticatedApp />;
};

export default App;
