import React from 'react';
import { motion } from 'framer-motion';
import { X, Copy } from 'lucide-react';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import { useWallet } from '../../context/WalletContext';
import { useToast } from '../../context/ToastContext';

interface ReceiveMoneyModalProps {
  onClose: () => void;
}

const ReceiveMoneyModal: React.FC<ReceiveMoneyModalProps> = ({ onClose }) => {
    const { userProfile } = useWallet();
    const { addToast } = useToast();

    const handleCopy = () => {
        navigator.clipboard.writeText(userProfile.walletId).then(() => {
            addToast('ID da carteira copiado!', 'success');
        }).catch(() => {
            addToast('Falha ao copiar ID.', 'error');
        });
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-dark-secondary rounded-2xl p-6 w-full max-w-sm relative text-center flex flex-col items-center"
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
                    <X size={24} />
                </button>
                <h2 className="text-xl font-bold mb-4">Receber Pagamento</h2>
                <p className="text-text-secondary text-sm px-4 mb-6">
                    Mostre este QR Code ou partilhe o seu ID para receber pagamentos.
                </p>
                <div className="bg-white p-4 rounded-lg">
                    <QRCode
                        value={userProfile.walletId}
                        size={180}
                        bgColor="#ffffff"
                        fgColor="#0D0D0D"
                        level="H"
                        includeMargin={false}
                    />
                </div>
                <div className="mt-6 w-full">
                    <p className="text-xs text-text-secondary">O seu ID da carteira TULU</p>
                    <div className="flex items-center justify-between bg-dark-tertiary rounded-lg p-3 mt-1">
                        <span className="text-sm text-text-primary font-mono break-all">{userProfile.walletId}</span>
                        <button onClick={handleCopy} className="ml-2 p-1 text-text-secondary hover:text-tulu-blue-light flex-shrink-0">
                            <Copy size={18} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ReceiveMoneyModal;