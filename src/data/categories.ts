import { Category } from '../types';

export const categories: Category[] = [
  // Income categories
  { id: '1', name: 'Salário', icon: '💰', color: 'bg-emerald-100 text-emerald-700', type: 'income' },
  { id: '2', name: 'Freelance', icon: '💻', color: 'bg-blue-100 text-blue-700', type: 'income' },
  { id: '3', name: 'Presente', icon: '🎁', color: 'bg-purple-100 text-purple-700', type: 'income' },
  { id: '4', name: 'Venda', icon: '🛍️', color: 'bg-pink-100 text-pink-700', type: 'income' },
  
  // Expense categories
  { id: '5', name: 'Comida/iFood', icon: '🍔', color: 'bg-orange-100 text-orange-700', type: 'expense' },
  { id: '6', name: 'Transporte/Uber', icon: '🚗', color: 'bg-yellow-100 text-yellow-700', type: 'expense' },
  { id: '7', name: 'Roupas/Beleza', icon: '👗', color: 'bg-pink-100 text-pink-700', type: 'expense' },
  { id: '8', name: 'Casa', icon: '🏠', color: 'bg-blue-100 text-blue-700', type: 'expense' },
  { id: '9', name: 'Saúde', icon: '💊', color: 'bg-green-100 text-green-700', type: 'expense' },
  { id: '10', name: 'Lazer', icon: '🎉', color: 'bg-purple-100 text-purple-700', type: 'expense' },
  { id: '11', name: 'Educação', icon: '📚', color: 'bg-indigo-100 text-indigo-700', type: 'expense' },
  { id: '12', name: 'Outros', icon: '💳', color: 'bg-gray-100 text-gray-700', type: 'expense' },
];