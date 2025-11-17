
import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';

const BalanceCard: React.FC = () => {
    const { balance } = useWallet();
    const [isVisible, setIsVisible] = useState(true);

    const formattedBalance = new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(balance);

    return (
        <div className="bg-gradient-to-br from-tulu-blue to-blue-900 rounded-2xl p-6 shadow-2xl shadow-tulu-blue/20 text-white relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/5 rounded-full opacity-50"></div>
            <div className="absolute -bottom-8 -left-8 w-40 h-40 border-2 border-white/10 rounded-full opacity-50"></div>
            <div className="relative z-10">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                         <span className="text-sm font-medium opacity-80">Saldo em KZ</span>
                         <ChevronDown size={16} className="opacity-70" />
                    </div>
                    <button onClick={() => setIsVisible(!isVisible)} className="focus:outline-none">
                        {isVisible ? <EyeOff size={20} className="opacity-80" /> : <Eye size={20} className="opacity-80" />}
                    </button>
                </div>
                <div className="mt-2">
                    <h2 className="text-4xl font-extrabold tracking-tight">
                        {isVisible ? formattedBalance : 'AOA ••••••'}
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default BalanceCard;
