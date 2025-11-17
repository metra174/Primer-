import React from 'react';
import { Home, History, User, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Screen } from '../App';

interface BottomNavProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-1 w-full transition-colors duration-200 ease-in-out ${
        isActive ? 'text-tulu-blue' : 'text-text-secondary hover:text-text-primary'
      }`}
      whileTap={{ scale: 0.9 }}
    >
      <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
      <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
      {isActive && (
        <motion.div
          layoutId="active-nav-indicator"
          className="absolute -bottom-2 h-1 w-8 bg-tulu-blue rounded-full"
        />
      )}
    </motion.button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
  const navItems = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'history', label: 'Histórico', icon: History },
    { id: 'dashboard', label: 'Ganhos', icon: BarChart2 },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-dark-secondary/80 backdrop-blur-lg border-t border-dark-tertiary max-w-lg mx-auto">
      <div className="flex justify-around items-center h-full px-4">
        {navItems.map(item => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeScreen === item.id}
            onClick={() => setActiveScreen(item.id as Screen)}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
