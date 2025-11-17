import React, { useState, FormEvent } from 'react';
import { useWallet } from '../context/WalletContext';
import { useToast } from '../context/ToastContext';
import { Contact, TransactionType, Transaction } from '../types';
import PinModal from './modals/PinModal';
import { X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SendMoneyModalProps {
  onClose: () => void;
}

type NewTransaction = Omit<Transaction, 'id' | 'date'>;

const SendMoneyModal: React.FC<SendMoneyModalProps> = ({ onClose }) => {
  const { contacts, addTransaction, balance } = useWallet();
  const { addToast } = useToast();
  const [amount, setAmount] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isPinModalOpen, setPinModalOpen] = useState(false);
  const [transactionData, setTransactionData] = useState<NewTransaction | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);

    if (!selectedContact) {
      setError('Por favor, selecione um contato.');
      return;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Por favor, insira um valor válido.');
      return;
    }
    if (numericAmount > balance) {
        setError('Saldo insuficiente.');
        return;
    }
    if (!description) {
      setError('Por favor, adicione uma descrição.');
      return;
    }
    
    setError('');
    setTransactionData({
      type: TransactionType.OUTGOING,
      amount: numericAmount,
      contact: selectedContact,
      description: description,
      currency: 'AOA',
    });
    setPinModalOpen(true);
  };

  const handlePinSuccess = () => {
    if (transactionData) {
      addTransaction(transactionData);
      setPinModalOpen(false);
      onClose();
      addToast('Transferência enviada com sucesso!', 'success');
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-dark-secondary rounded-2xl p-6 w-full max-w-sm relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
            <X size={24} />
          </button>
          <h2 className="text-xl font-bold mb-4">Enviar Dinheiro</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-secondary">Para</label>
              <select
                onChange={(e) => setSelectedContact(contacts.find(c => c.id === e.target.value) || null)}
                className="w-full bg-dark-tertiary border border-dark-tertiary rounded-lg p-2.5 mt-1 text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none"
              >
                <option value="">Selecione um contato TULU</option>
                {contacts.map(contact => (
                  <option key={contact.id} value={contact.id}>{contact.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Descrição</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: TULU Food, Corrida, etc."
                className="w-full bg-dark-tertiary border border-dark-tertiary rounded-lg p-2.5 mt-1 text-text-primary focus:ring-2 focus:ring-tulu-blue focus:outline-none"
              />
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary font-bold">AOA</span>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.00"
                className="w-full bg-dark-tertiary border border-dark-tertiary rounded-lg p-2.5 pl-12 text-text-primary text-2xl font-bold focus:ring-2 focus:ring-tulu-blue focus:outline-none text-center"
              />
            </div>
            {error && <p className="text-danger text-sm text-center">{error}</p>}
            <motion.button 
              type="submit" 
              className="w-full bg-tulu-blue hover:bg-tulu-blue-light text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={20} />
              Enviar
            </motion.button>
          </form>
        </motion.div>
      </div>
      <AnimatePresence>
        {isPinModalOpen && (
          <PinModal 
            onClose={() => setPinModalOpen(false)} 
            onSuccess={handlePinSuccess} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default SendMoneyModal;
