import React, { useState } from 'react';
// FIX: Use a namespace import for `react-router-dom` to address potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';

import { WalletProvider } from './context/WalletContext';
import { ToastProvider } from './context/ToastContext';

import HomeScreen from './screens/HomeScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import DashboardScreen from './screens/DashboardScreen';
import BottomNav from './components/BottomNav';
import ToastContainer from './components/ui/ToastContainer';
import LoginScreen from './screens/LoginScreen';

const AuthenticatedLayout: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-dark-primary font-sans flex flex-col max-w-lg mx-auto">
        <ToastContainer />
        <main className="flex-grow p-4 pb-24">
          {/* FIX: Use router components from the ReactRouterDOM namespace. */}
          <ReactRouterDOM.Routes>
            <ReactRouterDOM.Route path="/" element={<HomeScreen />} />
            <ReactRouterDOM.Route path="/historico" element={<HistoryScreen />} />
            <ReactRouterDOM.Route path="/ganhos" element={<DashboardScreen />} />
            <ReactRouterDOM.Route path="/perfil" element={<ProfileScreen onLogout={onLogout} />} />
            <ReactRouterDOM.Route path="*" element={<ReactRouterDOM.Navigate to="/" />} />
          </ReactRouterDOM.Routes>
        </main>
        <BottomNav />
      </div>
    </WalletProvider>
  )
}


const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    // Here you would also clear tokens, etc.
    setIsAuthenticated(false);
  };

  return (
    <ToastProvider>
      {/* FIX: Use router components from the ReactRouterDOM namespace. */}
      <ReactRouterDOM.Routes>
        <ReactRouterDOM.Route 
          path="/login" 
          element={
            !isAuthenticated ? (
              <LoginScreen onLoginSuccess={handleLoginSuccess} />
            ) : (
              <ReactRouterDOM.Navigate to="/" />
            )
          }
        />
        <ReactRouterDOM.Route 
          path="/*"
          element={
            isAuthenticated ? (
              <AuthenticatedLayout onLogout={handleLogout} />
            ) : (
              <ReactRouterDOM.Navigate to="/login" />
            )
          }
        />
      </ReactRouterDOM.Routes>
    </ToastProvider>
  );
};

export default App;