import React from 'react';
import { Transaction } from '../types';
import TransactionItem from './TransactionItem';
import { AnimatePresence } from 'framer-motion';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return <p className="text-center text-text-secondary">Nenhuma transação encontrada.</p>;
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {transactions.map(tx => (
          <TransactionItem key={tx.id} transaction={tx} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TransactionList;
