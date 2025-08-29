import React from 'react';
import { Transaction } from '../types';
import { categories } from '../data/categories';
import { formatCurrency } from '../utils/girlMath';

interface CategoryStatsProps {
  transactions: Transaction[];
}

export function CategoryStats({ transactions }: CategoryStatsProps) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const categoryStats = categories.map(category => {
    const categoryTransactions = monthlyTransactions.filter(t => t.category === category.id);
    const total = categoryTransactions.reduce((sum, t) => sum + t.amount, 0);
    
    return {
      ...category,
      total,
      count: categoryTransactions.length,
      transactions: categoryTransactions
    };
  }).filter(stat => stat.total > 0);

  const maxAmount = Math.max(...categoryStats.map(stat => stat.total));

  const totalExpenses = categoryStats
    .filter(stat => stat.type === 'expense')
    .reduce((sum, stat) => sum + stat.total, 0);

  const totalIncome = categoryStats
    .filter(stat => stat.type === 'income')
    .reduce((sum, stat) => sum + stat.total, 0);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          📊 Estatísticas do Mês
        </h2>
        <p className="text-gray-600">
          Vamos ver onde você investiu sua grana! ✨
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-emerald-400 to-green-500 p-6 rounded-2xl text-white">
          <h3 className="text-lg font-semibold mb-2">💰 Total de Receitas</h3>
          <p className="text-3xl font-bold">{formatCurrency(totalIncome)}</p>
          <p className="text-emerald-100 text-sm mt-1">Você arrasou! 🌟</p>
        </div>

        <div className="bg-gradient-to-r from-rose-400 to-pink-500 p-6 rounded-2xl text-white">
          <h3 className="text-lg font-semibold mb-2">🛍️ Total de Gastos</h3>
          <p className="text-3xl font-bold">{formatCurrency(totalExpenses)}</p>
          <p className="text-rose-100 text-sm mt-1">Investindo em você! 💕</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-6">
          🏷️ Gastos por Categoria
        </h3>
        
        <div className="space-y-4">
          {categoryStats
            .filter(stat => stat.type === 'expense')
            .sort((a, b) => b.total - a.total)
            .map(stat => {
              const percentage = maxAmount > 0 ? (stat.total / maxAmount) * 100 : 0;
              
              return (
                <div key={stat.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{stat.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-800">{stat.name}</p>
                        <p className="text-sm text-gray-500">{stat.count} transações</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">{formatCurrency(stat.total)}</p>
                      <p className="text-sm text-gray-500">
                        {((stat.total / totalExpenses) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
        </div>

        {categoryStats.filter(stat => stat.type === 'expense').length === 0 && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <p className="text-gray-600">Nenhum gasto registrado este mês!</p>
            <p className="text-gray-500 text-sm">Você é uma poupadora nata! ✨</p>
          </div>
        )}
      </div>

      {/* Income Breakdown */}
      {categoryStats.filter(stat => stat.type === 'income').length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6">
            💎 Receitas por Categoria
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryStats
              .filter(stat => stat.type === 'income')
              .sort((a, b) => b.total - a.total)
              .map(stat => (
                <div key={stat.id} className={`${stat.color} p-4 rounded-xl`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{stat.icon}</span>
                    <div>
                      <p className="font-semibold">{stat.name}</p>
                      <p className="text-sm opacity-75">{stat.count} transações</p>
                      <p className="font-bold text-lg">{formatCurrency(stat.total)}</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}