import { useState, useEffect } from 'react';
import { Transaction } from '../types';

const STORAGE_KEY = 'finance-app-transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setTransactions(JSON.parse(stored));
    } else {
      // Add some sample transactions for demo
      const sampleTransactions: Transaction[] = [
        {
          id: '1',
          type: 'income',
          amount: 3500,
          category: '1', // Salário
          description: 'Salário Janeiro',
          date: new Date().toISOString()
        },
        {
          id: '2',
          type: 'expense',
          amount: 45.90,
          category: '5', // Comida/iFood
          description: 'iFood - Jantar',
          date: new Date().toISOString()
        },
        {
          id: '3',
          type: 'expense',
          amount: 25.00,
          category: '6', // Transporte/Uber
          description: 'Uber para o trabalho',
          date: new Date().toISOString()
        }
      ];
      setTransactions(sampleTransactions);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID()
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const getMonthlyData = (month: number, year: number) => {
    const monthlyTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === month && date.getFullYear() === year;
    });

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
      transactions: monthlyTransactions
    };
  };

  const getCurrentMonthData = () => {
    const now = new Date();
    return getMonthlyData(now.getMonth(), now.getFullYear());
  };

  const getYearlyData = (year: number) => {
    const yearlyTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getFullYear() === year;
    });

    const monthlyBreakdown = Array.from({ length: 12 }, (_, month) => {
      const monthData = getMonthlyData(month, year);
      return {
        month,
        ...monthData
      };
    });

    const totalIncome = yearlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = yearlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income: totalIncome,
      expenses: totalExpenses,
      balance: totalIncome - totalExpenses,
      monthlyBreakdown,
      transactions: yearlyTransactions
    };
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    getMonthlyData,
    getCurrentMonthData,
    getYearlyData
  };
}