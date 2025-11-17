import React from 'react';
import { useWallet } from '../context/WalletContext';
import { TransactionType } from '../types';
import TransactionList from '../components/TransactionList';
import EarningsChart from '../components/dashboard/EarningsChart';
import { DollarSign, ListChecks, Star } from 'lucide-react';

const StatCard: React.FC<{ icon: React.ElementType, label: string, value: string }> = ({ icon: Icon, label, value }) => (
    <div className="bg-dark-secondary p-4 rounded-lg flex items-center gap-4">
        <div className="p-2 bg-dark-tertiary rounded-md">
            <Icon className="text-tulu-blue" size={20} />
        </div>
        <div>
            <p className="text-sm text-text-secondary">{label}</p>
            <p className="font-bold text-text-primary">{value}</p>
        </div>
    </div>
);

const DashboardScreen: React.FC = () => {
    const { transactions } = useWallet();

    const incomingTransactions = transactions.filter(tx => tx.type === TransactionType.INCOMING);
    const totalEarnings = incomingTransactions.reduce((acc, tx) => acc + tx.amount, 0);

    const formattedEarnings = new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
    }).format(totalEarnings);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Painel de Ganhos</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard icon={DollarSign} label="Ganhos (Mês)" value={formattedEarnings} />
                <StatCard icon={ListChecks} label="Serviços Concluídos" value="42" />
                <StatCard icon={Star} label="Avaliação Média" value="4.9" />
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Gráfico de Ganhos</h2>
                <EarningsChart />
            </div>

            <div>
                <h2 className="text-xl font-bold mb-4">Detalhes dos Ganhos</h2>
                <TransactionList transactions={incomingTransactions} />
            </div>
        </div>
    );
};

export default DashboardScreen;
