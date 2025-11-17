
import { Contact, Transaction, TransactionType, UserProfile } from './types';

export const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Ana Flávia', avatarUrl: 'https://i.pravatar.cc/150?u=ana' },
  { id: '2', name: 'Bruno Gomes', avatarUrl: 'https://i.pravatar.cc/150?u=bruno' },
  { id: '3', name: 'Carla Manuela', avatarUrl: 'https://i.pravatar.cc/150?u=carla' },
  { id: '4', name: 'David Jorge', avatarUrl: 'https://i.pravatar.cc/150?u=david' },
  { id: '5', name: 'ENDE', avatarUrl: 'https://picsum.photos/seed/power/100' },
  { id: '6', name: 'Unitel', avatarUrl: 'https://picsum.photos/seed/internet/100' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    type: TransactionType.INCOMING,
    amount: 75000.00,
    currency: 'AOA',
    description: 'Ganhos TULU Corridas',
    date: '2024-07-28T10:00:00Z',
    contact: { id: 'c-tulu', name: 'TULU Plataforma', avatarUrl: 'https://picsum.photos/seed/tulu/100' },
  },
  {
    id: 't2',
    type: TransactionType.OUTGOING,
    amount: 5500.00,
    currency: 'AOA',
    description: 'Almoço TULU Food',
    date: '2024-07-27T20:30:00Z',
    contact: MOCK_CONTACTS[0],
  },
  {
    id: 't3',
    type: TransactionType.OUTGOING,
    amount: 8000.00,
    currency: 'AOA',
    description: 'Recarga Unitel',
    date: '2024-07-26T14:00:00Z',
    contact: MOCK_CONTACTS[5],
  },
  {
    id: 't4',
    type: TransactionType.INCOMING,
    amount: 10000.00,
    currency: 'AOA',
    description: 'Recebido de David',
    date: '2024-07-25T11:45:00Z',
    contact: MOCK_CONTACTS[3],
  },
  {
    id: 't5',
    type: TransactionType.OUTGOING,
    amount: 15000.00,
    currency: 'AOA',
    description: 'TULU Encomendas',
    date: '2024-07-25T09:00:00Z',
    contact: { id: 'c-store', name: 'Loja Parceira', avatarUrl: 'https://picsum.photos/seed/store/100' },
  },
];

export const USER_PROFILE: UserProfile = {
    name: 'João Baptista',
    walletId: 'tulu-pay-joao-baptista-ao-244',
    avatarUrl: 'https://i.pravatar.cc/150?u=joao'
};

export const INITIAL_BALANCE = 185500.00;
export const INITIAL_TULU_POINTS = 1250;
