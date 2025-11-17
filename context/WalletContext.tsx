
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Transaction, Contact, TransactionType, UserProfile } from '../types';
import { MOCK_TRANSACTIONS, MOCK_CONTACTS, INITIAL_BALANCE, USER_PROFILE, INITIAL_TULU_POINTS } from '../constants';

interface WalletContextType {
  balance: number;
  transactions: Transaction[];
  contacts: Contact[];
  userProfile: UserProfile;
  tuluPoints: number;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [contacts] = useState<Contact[]>(MOCK_CONTACTS);
  const [userProfile] = useState<UserProfile>(USER_PROFILE);
  const [tuluPoints, setTuluPoints] = useState<number>(INITIAL_TULU_POINTS);

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `t${Date.now()}`,
      date: new Date().toISOString(),
    };

    setTransactions(prev => [newTransaction, ...prev]);

    if (newTransaction.type === TransactionType.OUTGOING) {
      setBalance(prev => prev - newTransaction.amount);
      setTuluPoints(prev => prev + Math.floor(newTransaction.amount / 100)); // Ganha pontos em gastos
    } else {
      setBalance(prev => prev + newTransaction.amount);
    }
  };

  return (
    <WalletContext.Provider value={{ balance, transactions, contacts, userProfile, tuluPoints, addTransaction }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
