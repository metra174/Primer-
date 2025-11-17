import React from 'react';
import { Home, History, User, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
// FIX: Use a namespace import for `react-router-dom` to address potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';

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

const BottomNav: React.FC = () => {
  // FIX: Use router hooks from the ReactRouterDOM namespace.
  const location = ReactRouterDOM.useLocation();
  const navigate = ReactRouterDOM.useNavigate();

  const navItems = [
    { path: '/', label: 'Início', icon: Home },
    { path: '/historico', label: 'Histórico', icon: History },
    { path: '/ganhos', label: 'Ganhos', icon: BarChart2 },
    { path: '/perfil', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-dark-secondary/80 backdrop-blur-lg border-t border-dark-tertiary max-w-lg mx-auto">
      <div className="flex justify-around items-center h-full px-4">
        {navItems.map(item => (
          <NavItem
            key={item.path}
            icon={item.icon}
            label={item.label}
            isActive={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;