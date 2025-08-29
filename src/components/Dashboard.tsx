import React from 'react';
import { TrendingUp, TrendingDown, Heart, Sparkles } from 'lucide-react';
import { formatCurrency, getMotivationalMessage } from '../utils/girlMath';

interface DashboardProps {
  income: number;
  expenses: number;
  balance: number;
}

export function Dashboard({ income, expenses, balance }: DashboardProps) {
  const isPositive = balance >= 0;
  const savingsRate = income > 0 ? ((balance / income) * 100) : 0;
  
  return (
    <div className="space-y-6">
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-emerald-400 to-emerald-500 p-6 rounded-3xl text-white shadow-lg transform hover:scale-105 transition-transform duration-200 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Receitas deste mês</p>
              <p className="text-3xl font-bold">{formatCurrency(income)}</p>
              <p className="text-xs text-emerald-200 mt-1">Você arrasou! 🌟</p>
            </div>
            <TrendingUp className="h-10 w-10 text-emerald-200 group-hover:scale-110 transition-transform duration-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-400 to-pink-500 p-6 rounded-3xl text-white shadow-lg transform hover:scale-105 transition-transform duration-200 group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-rose-100 text-sm font-medium">Gastos deste mês</p>
              <p className="text-3xl font-bold">{formatCurrency(expenses)}</p>
              <p className="text-xs text-rose-200 mt-1">Investindo em você! 💕</p>
            </div>
            <TrendingDown className="h-10 w-10 text-rose-200 group-hover:scale-110 transition-transform duration-200" />
          </div>
        </div>

        <div className={`bg-gradient-to-r ${isPositive ? 'from-purple-400 to-violet-500' : 'from-amber-400 to-orange-500'} p-6 rounded-3xl text-white shadow-lg transform hover:scale-105 transition-transform duration-200 group`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`${isPositive ? 'text-purple-100' : 'text-amber-100'} text-sm font-medium`}>
                {isPositive ? 'Você economizou!' : 'Quase lá!'}
              </p>
              <p className="text-3xl font-bold">{formatCurrency(Math.abs(balance))}</p>
              <p className={`text-xs mt-1 ${isPositive ? 'text-purple-200' : 'text-amber-200'}`}>
                {isPositive ? 'Dinheiro sobrando! 🎉' : 'Próximo mês! 💪'}
              </p>
            </div>
            <Heart className={`h-10 w-10 ${isPositive ? 'text-purple-200' : 'text-amber-200'} group-hover:scale-110 transition-transform duration-200`} />
          </div>
        </div>
      </div>

      {/* Girl Math Motivation */}
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-3xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="h-6 w-6 text-pink-500" />
          <h3 className="text-xl font-bold text-gray-800">Girl Math do Dia</h3>
        </div>
        
        <div className="bg-white bg-opacity-70 p-4 rounded-2xl">
          <p className="text-purple-800 font-semibold text-center">
            {getMotivationalMessage(balance)}
          </p>
          
          {isPositive && savingsRate > 0 && (
            <div className="mt-3 p-3 bg-purple-50 rounded-xl">
              <p className="text-sm text-purple-700 text-center">
                💎 Você está poupando {savingsRate.toFixed(1)}% da sua renda!
              </p>
            </div>
          )}
          
          {expenses > 0 && (
            <div className="mt-3 p-3 bg-pink-50 rounded-xl">
              <p className="text-sm text-pink-700 text-center">
                🧮 Seus gastos divididos por 30 dias = só R$ {(expenses / 30).toFixed(2)} por dia!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      {transactions.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Transações</p>
            <p className="text-2xl font-bold text-gray-800">{transactions.length}</p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Gasto Médio</p>
            <p className="text-2xl font-bold text-gray-800">
              {formatCurrency(expenses / Math.max(transactions.filter(t => t.type === 'expense').length, 1))}
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Maior Gasto</p>
            <p className="text-2xl font-bold text-gray-800">
              {formatCurrency(Math.max(...transactions.filter(t => t.type === 'expense').map(t => t.amount), 0))}
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Dias Ativos</p>
            <p className="text-2xl font-bold text-gray-800">
              {new Set(transactions.map(t => new Date(t.date).toDateString())).size}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}