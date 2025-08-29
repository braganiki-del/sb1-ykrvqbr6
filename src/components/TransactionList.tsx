import React from 'react';
import { Trash2, Heart } from 'lucide-react';
import { Transaction } from '../types';
import { categories } from '../data/categories';
import { formatCurrency, getMotivationalMessage } from '../utils/girlMath';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export function TransactionList({ transactions, onDeleteTransaction }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
        <div className="text-6xl mb-4">💸</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          Nenhuma transação ainda
        </h3>
        <p className="text-gray-500">
          Adicione sua primeira receita ou gasto clicando no botão + ✨
        </p>
      </div>
    );
  }

  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const todayTransactions = sortedTransactions.filter(t => {
    const today = new Date();
    const transactionDate = new Date(t.date);
    return today.toDateString() === transactionDate.toDateString();
  });

  const otherTransactions = sortedTransactions.filter(t => {
    const today = new Date();
    const transactionDate = new Date(t.date);
    return today.toDateString() !== transactionDate.toDateString();
  });

  const balance = transactions.reduce((acc, t) => 
    acc + (t.type === 'income' ? t.amount : -t.amount), 0
  );

  return (
    <div className="space-y-6">
      {/* Motivational Message */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <Heart className="h-6 w-6 text-pink-500" />
          <h3 className="text-lg font-bold text-gray-800">Girl Math Status</h3>
        </div>
        <p className="text-purple-700 font-medium text-center">
          {getMotivationalMessage(balance)}
        </p>
      </div>

      {/* Today's Transactions */}
      {todayTransactions.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            ✨ Hoje ({todayTransactions.length})
          </h3>
          
          <div className="space-y-3">
            {todayTransactions.map(transaction => {
              const category = categories.find(c => c.id === transaction.category);
              
              return (
                <div
                  key={transaction.id}
                  className={`p-4 rounded-2xl shadow-sm border-l-4 ${
                    transaction.type === 'income'
                      ? 'bg-emerald-50 border-emerald-400'
                      : 'bg-rose-50 border-rose-400'
                  } hover:shadow-md transition-shadow duration-200 transform hover:scale-[1.02]`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category?.icon || '💳'}</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {transaction.description || category?.name}
                        </h4>
                        <p className="text-sm text-gray-500">Hoje</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`font-bold text-lg ${
                        transaction.type === 'income' 
                          ? 'text-emerald-600' 
                          : 'text-rose-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </span>
                      
                      <button
                        onClick={() => onDeleteTransaction(transaction.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Other Transactions */}
      {otherTransactions.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            📊 Histórico ({otherTransactions.length})
          </h3>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {otherTransactions.slice(0, 20).map(transaction => {
              const category = categories.find(c => c.id === transaction.category);
              const date = new Date(transaction.date).toLocaleDateString('pt-BR');
              
              return (
                <div
                  key={transaction.id}
                  className={`p-4 rounded-2xl shadow-sm border-l-4 ${
                    transaction.type === 'income'
                      ? 'bg-emerald-50 border-emerald-400'
                      : 'bg-rose-50 border-rose-400'
                  } hover:shadow-md transition-shadow duration-200`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{category?.icon || '💳'}</span>
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {transaction.description || category?.name}
                        </h4>
                        <p className="text-sm text-gray-500">{date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`font-bold text-lg ${
                        transaction.type === 'income' 
                          ? 'text-emerald-600' 
                          : 'text-rose-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </span>
                      
                      <button
                        onClick={() => onDeleteTransaction(transaction.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {otherTransactions.length > 20 && (
            <div className="text-center mt-4">
              <p className="text-sm text-gray-500">
                Mostrando as 20 transações mais recentes
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}