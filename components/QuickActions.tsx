import React from 'react';
import { ArrowUpRight, ArrowDownLeft, QrCode, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

const ActionButton: React.FC<{
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}> = ({ icon: Icon, label, onClick }) => (
  <motion.button 
    onClick={onClick} 
    className="flex flex-col items-center gap-2 text-text-primary hover:text-tulu-blue-light transition-colors group"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <div className="w-14 h-14 bg-dark-secondary rounded-full flex items-center justify-center group-hover:bg-tulu-blue transition-colors">
      <Icon size={24} />
    </div>
    <span className="text-sm font-medium">{label}</span>
  </motion.button>
);

interface QuickActionsProps {
  onSendClick: () => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onSendClick }) => {
  return (
    <div className="grid grid-cols-4 gap-4 py-4">
      <ActionButton icon={ArrowUpRight} label="Enviar" onClick={onSendClick} />
      <ActionButton icon={ArrowDownLeft} label="Receber" />
      <ActionButton icon={CreditCard} label="Pagar" />
      <ActionButton icon={QrCode} label="QR Code" />
    </div>
  );
};

export default QuickActions;
