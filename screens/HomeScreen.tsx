import React, { useState } from 'react';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import QuickActions from '../components/QuickActions';
import TransactionList from '../components/TransactionList';
import { useWallet } from '../context/WalletContext';
import SendMoneyModal from '../components/SendMoneyModal';
import ReceiveMoneyModal from '../components/modals/ReceiveMoneyModal';
import { useToast } from '../context/ToastContext';

const HomeScreen: React.FC = () => {
  const { transactions } = useWallet();
  const { addToast } = useToast();
  const [isSendModalOpen, setSendModalOpen] = useState(false);
  const [isReceiveModalOpen, setReceiveModalOpen] = useState(false);

  const handlePayClick = () => {
      addToast('Funcionalidade de Pagamento em breve!', 'info');
  };

  const recentTransactions = transactions.slice(0, 4);

  return (
    <div className="space-y-6">
      <Header />
      <h2 className="text-center text-text-secondary text-sm -mt-4">O teu dinheiro, mais livre.</h2>
      <BalanceCard />
      <QuickActions 
        onSendClick={() => setSendModalOpen(true)}
        onReceiveClick={() => setReceiveModalOpen(true)}
        onPayClick={handlePayClick}
        onQrCodeClick={() => setReceiveModalOpen(true)} // Reusing receive modal for QR
      />
      <div>
        <h2 className="text-xl font-bold mb-4">Atividade Recente</h2>
        <TransactionList transactions={recentTransactions} />
      </div>
      {isSendModalOpen && <SendMoneyModal onClose={() => setSendModalOpen(false)} />}
      {isReceiveModalOpen && <ReceiveMoneyModal onClose={() => setReceiveModalOpen(false)} />}
    </div>
  );
};

export default HomeScreen;