import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Sparkles } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/girlMath';
import { categories } from '../data/categories';

interface MonthlyReportProps {
  getMonthlyData: (month: number, year: number) => {
    income: number;
    expenses: number;
    balance: number;
    transactions: Transaction[];
  };
  transactions: Transaction[];
}

export function MonthlyReport({ getMonthlyData }: MonthlyReportProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const monthData = getMonthlyData(selectedMonth, selectedYear);
  
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (selectedMonth === 0) {
        setSelectedMonth(11);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    } else {
      if (selectedMonth === 11) {
        setSelectedMonth(0);
        setSelectedYear(selectedYear + 1);
      } else {
        setSelectedMonth(selectedMonth + 1);
      }
    }
  };

  const categoryBreakdown = categories.map(category => {
    const categoryTransactions = monthData.transactions.filter(t => t.category === category.id);
    const total = categoryTransactions.reduce((sum, t) => sum + t.amount, 0);
    
    return {
      ...category,
      total,
      count: categoryTransactions.length
    };
  }).filter(stat => stat.total > 0);

  const savingsRate = monthData.income > 0 ? ((monthData.balance / monthData.income) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Month Navigation */}
      <div className="bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {months[selectedMonth]} {selectedYear}
            </h2>
            <p className="text-sm text-gray-500">Relatório mensal ✨</p>
          </div>
          
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Monthly Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-emerald-100 to-green-100 p-4 rounded-xl">
            <p className="text-sm text-emerald-700 font-medium">Receitas</p>
            <p className="text-2xl font-bold text-emerald-800">{formatCurrency(monthData.income)}</p>
          </div>
          
          <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-4 rounded-xl">
            <p className="text-sm text-rose-700 font-medium">Gastos</p>
            <p className="text-2xl font-bold text-rose-800">{formatCurrency(monthData.expenses)}</p>
          </div>
          
          <div className={`bg-gradient-to-r ${monthData.balance >= 0 ? 'from-purple-100 to-violet-100' : 'from-orange-100 to-yellow-100'} p-4 rounded-xl`}>
            <p className={`text-sm font-medium ${monthData.balance >= 0 ? 'text-purple-700' : 'text-orange-700'}`}>
              {monthData.balance >= 0 ? 'Sobrou' : 'Faltou'}
            </p>
            <p className={`text-2xl font-bold ${monthData.balance >= 0 ? 'text-purple-800' : 'text-orange-800'}`}>
              {formatCurrency(Math.abs(monthData.balance))}
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-4 rounded-xl">
            <p className="text-sm text-blue-700 font-medium">Taxa de Poupança</p>
            <p className="text-2xl font-bold text-blue-800">
              {savingsRate >= 0 ? '+' : ''}{savingsRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Category Analysis */}
      {categoryBreakdown.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-pink-500" />
            Análise Detalhada
          </h3>
          
          <div className="space-y-4">
            {categoryBreakdown
              .sort((a, b) => b.total - a.total)
              .map(stat => (
                <div key={stat.id} className={`${stat.color} p-4 rounded-xl`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{stat.icon}</span>
                      <div>
                        <p className="font-semibold">{stat.name}</p>
                        <p className="text-sm opacity-75">
                          {stat.count} transação{stat.count !== 1 ? 'ões' : ''}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-bold text-lg">{formatCurrency(stat.total)}</p>
                      {stat.type === 'expense' && monthData.expenses > 0 && (
                        <p className="text-sm opacity-75">
                          {((stat.total / monthData.expenses) * 100).toFixed(1)}% do total
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Girl Math Insights */}
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          💕 Girl Math do Mês
        </h3>
        
        <div className="space-y-3">
          {monthData.balance >= 0 && (
            <div className="bg-white bg-opacity-70 p-4 rounded-xl">
              <p className="font-semibold text-purple-800">
                🎉 Você economizou {formatCurrency(monthData.balance)}!
              </p>
              <p className="text-sm text-purple-700">
                Isso é como ganhar {Math.floor(monthData.balance / 30)} cafezinhos! ☕
              </p>
            </div>
          )}
          
          <div className="bg-white bg-opacity-70 p-4 rounded-xl">
            <p className="font-semibold text-purple-800">
              💸 Você gastou {formatCurrency(monthData.expenses)} no total
            </p>
            <p className="text-sm text-purple-700">
              Isso é só R$ {(monthData.expenses / 30).toFixed(2)} por dia - menos que um delivery!
            </p>
          </div>
          
          {savingsRate > 10 && (
            <div className="bg-white bg-opacity-70 p-4 rounded-xl">
              <p className="font-semibold text-purple-800">
                👑 Taxa de poupança de {savingsRate.toFixed(1)}%
              </p>
              <p className="text-sm text-purple-700">
                Você está no caminho certo para ser milionária! 💎
              </p>
            </div>
          )}
        </div>
      </div>

      {monthData.transactions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Nenhuma transação neste mês
          </h3>
          <p className="text-gray-500">
            Selecione outro mês ou adicione algumas transações!
          </p>
        </div>
      )}
    </div>
  );
}