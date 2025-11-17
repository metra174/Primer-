
import React, { useState, useMemo } from 'react';
import { useWallet } from '../context/WalletContext';
import TransactionList from '../components/TransactionList';
import { Search } from 'lucide-react';

const HistoryScreen: React.FC = () => {
  const { transactions } = useWallet();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = useMemo(() => {
    if (!searchTerm) {
      return transactions;
    }
    return transactions.filter(
      tx =>
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [transactions, searchTerm]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Histórico de Atividade</h1>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
        <input
          type="text"
          placeholder="Pesquisar por nome ou descrição..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-dark-secondary border border-dark-tertiary rounded-lg py-2.5 pl-10 pr-4 text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none"
        />
      </div>
      <TransactionList transactions={filteredTransactions} />
    </div>
  );
};

export default HistoryScreen;
