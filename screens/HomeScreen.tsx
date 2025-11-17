
import React, { useState } from 'react';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import QuickActions from '../components/QuickActions';
import TransactionList from '../components/TransactionList';
import { useWallet } from '../context/WalletContext';
import SendMoneyModal from '../components/SendMoneyModal';

const HomeScreen: React.FC = () => {
  const { transactions } = useWallet();
  const [isSendModalOpen, setSendModalOpen] = useState(false);

  const recentTransactions = transactions.slice(0, 4);

  return (
    <div className="space-y-6">
      <Header />
      <h2 className="text-center text-text-secondary text-sm -mt-4">O teu dinheiro, mais livre.</h2>
      <BalanceCard />
      <QuickActions onSendClick={() => setSendModalOpen(true)} />
      <div>
        <h2 className="text-xl font-bold mb-4">Atividade Recente</h2>
        <TransactionList transactions={recentTransactions} />
      </div>
      {isSendModalOpen && <SendMoneyModal onClose={() => setSendModalOpen(false)} />}
    </div>
  );
};

export default HomeScreen;
