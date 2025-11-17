import React from 'react';
import { useWallet } from '../context/WalletContext';
import { useToast } from '../context/ToastContext';
import { Bell, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
    const { userProfile, tuluPoints } = useWallet();
    const { addToast } = useToast();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Bom dia';
        if (hour < 18) return 'Boa tarde';
        return 'Boa noite';
    };

    const handleNotificationsClick = () => {
        addToast('Não há novas notificações.', 'info');
    };

    return (
        <header className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-12 h-12 rounded-full border-2 border-tulu-blue" />
                <div>
                    <p className="text-sm text-text-secondary">{getGreeting()},</p>
                    <h1 className="text-lg font-bold text-text-primary">{userProfile.name}</h1>
                     <div className="flex items-center gap-1 text-sm text-tulu-blue-light font-bold">
                        <Sparkles size={14} className="text-yellow-400" />
                        <span>{new Intl.NumberFormat('pt-AO').format(tuluPoints)} TULU Points</span>
                    </div>
                </div>
            </div>
            <button 
                onClick={handleNotificationsClick}
                className="relative p-2 rounded-full bg-dark-secondary hover:bg-dark-tertiary transition-colors"
                aria-label="Ver notificações"
            >
                <Bell size={20} className="text-text-secondary" />
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-danger ring-2 ring-dark-secondary"></span>
            </button>
        </header>
    );
};

export default Header;