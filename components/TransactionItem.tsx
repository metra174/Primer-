import React from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface TransactionItemProps {
  transaction: Transaction;
}

const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const { type, amount, description, contact, date, currency } = transaction;

  const isIncoming = type === TransactionType.INCOMING;

  const formattedAmount = new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: currency,
  }).format(amount);

  const formattedDate = new Date(date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
  });

  const Icon = isIncoming ? ArrowDownLeft : ArrowUpRight;
  const color = isIncoming ? 'text-success' : 'text-danger';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      className="flex items-center p-3 bg-dark-secondary rounded-lg hover:bg-dark-tertiary transition-colors"
    >
      <div className="flex-shrink-0 mr-4">
        <img src={contact.avatarUrl} alt={contact.name} className="w-10 h-10 rounded-full" />
      </div>
      <div className="flex-grow">
        <p className="font-semibold text-text-primary">{description}</p>
        <p className="text-sm text-text-secondary">{contact.name} · {formattedDate}</p>
      </div>
      <div className="flex items-center gap-1 text-right">
        <span className={`font-bold ${isIncoming ? 'text-success' : 'text-text-primary'}`}>{formattedAmount}</span>
        <Icon size={16} className={color} />
      </div>
    </motion.div>
  );
};

export default TransactionItem;
