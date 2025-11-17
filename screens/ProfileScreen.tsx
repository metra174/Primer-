import React from 'react';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import { useWallet } from '../context/WalletContext';
import { useToast } from '../context/ToastContext';
import { LogOut, Shield, CreditCard, Globe, HelpCircle } from 'lucide-react';

interface ProfileOptionProps {
    icon: React.ElementType;
    label: string;
    onClick?: () => void;
}

const ProfileOption: React.FC<ProfileOptionProps> = ({ icon: Icon, label, onClick }) => (
    <button onClick={onClick} className="flex items-center w-full p-4 bg-dark-secondary rounded-lg text-left hover:bg-dark-tertiary transition-colors">
        <Icon size={20} className="text-text-secondary mr-4" />
        <span className="text-text-primary font-medium">{label}</span>
    </button>
);

interface ProfileScreenProps {
    onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout }) => {
    const { userProfile } = useWallet();
    const { addToast } = useToast();

    const handleComingSoon = () => {
        addToast('Funcionalidade em desenvolvimento.', 'info');
    };

    return (
        <div className="flex flex-col items-center text-center space-y-6">
            <img 
                src={userProfile.avatarUrl} 
                alt={userProfile.name}
                className="w-24 h-24 rounded-full border-4 border-tulu-blue"
            />
            <div >
                <h1 className="text-2xl font-bold">{userProfile.name}</h1>
                <p className="text-sm text-text-secondary break-all px-4">{userProfile.walletId}</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg">
                <QRCode 
                    value={userProfile.walletId} 
                    size={160}
                    bgColor="#ffffff"
                    fgColor="#0D0D0D"
                    level="H"
                    includeMargin={false}
                />
            </div>
            <p className="text-text-secondary text-sm px-8">
                Mostre este QR Code para receber pagamentos na TULU.
            </p>

            <div className="w-full text-left space-y-3 pt-6">
                 <ProfileOption icon={Shield} label="Segurança (PIN, Biometria)" onClick={handleComingSoon} />
                 <ProfileOption icon={CreditCard} label="Métodos de Pagamento" onClick={handleComingSoon} />
                 <ProfileOption icon={Globe} label="Moedas e Câmbio" onClick={handleComingSoon} />
                 <ProfileOption icon={HelpCircle} label="Central de Ajuda" onClick={handleComingSoon} />
                 <ProfileOption icon={LogOut} label="Sair" onClick={onLogout} />
            </div>
        </div>
    );
};

export default ProfileScreen;