export enum TransactionType {
  INCOMING = 'incoming',
  OUTGOING = 'outgoing',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string;
  date: string;
  contact: Contact;
}

export interface Contact {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface UserProfile {
  name: string;
  walletId: string;
  avatarUrl: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}