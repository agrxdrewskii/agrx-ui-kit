import { useQuery } from '@tanstack/react-query';

// This file is now a placeholder for TanStack Query hooks.
// The actual API fetching logic will be implemented in the corresponding services.

// --- MOCK API FUNCTIONS (to be replaced with actual API calls) ---
const fetchPortfolio = async () => {
  console.log('Fetching portfolio...');
  // Example: return await apiClient.get('/account/portfolio');
  return { totalValue: 100000, change24h: 1234 };
};

const fetchBalances = async () => {
  console.log('Fetching balances...');
  return { available: 50000, pending: 5000 };
};

const fetchPositions = async () => {
  console.log('Fetching positions...');
  return [];
};

const fetchTransactions = async () => {
  console.log('Fetching transactions...');
  return [];
};

// --- REACT QUERY HOOKS ---

export const usePortfolio = () => {
  return useQuery({
    queryKey: ['portfolio'],
    queryFn: fetchPortfolio,
  });
};

export const useBalances = () => {
  return useQuery({
    queryKey: ['balances'],
    queryFn: fetchBalances,
  });
};

export const usePositions = () => {
  return useQuery({
    queryKey: ['positions'],
    queryFn: fetchPositions,
  });
};

export const useTransactions = () => {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: fetchTransactions,
  });
};
