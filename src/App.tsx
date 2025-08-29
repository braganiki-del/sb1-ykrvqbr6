import React, { useState } from 'react';
import { Heart, Calendar, PieChart, TrendingUp } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { CategoryStats } from './components/CategoryStats';
import { MonthlyReport } from './components/MonthlyReport';
import { InstallmentManager } from './components/InstallmentManager';
import { BillReminders } from './components/BillReminders';
import { useTransactions } from './hooks/useTransactions';

type ViewType = 'dashboard' | 'stats' | 'report' | 'installments' | 'bills';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const { 
    transactions, 
    addTransaction, 
    deleteTransaction, 
    getCurrentMonthData,
    getMonthlyData 
  } = useTransactions();

  const currentMonth = getCurrentMonthData();

  const navigation = [
    { id: 'dashboard', label: 'Início', icon: Heart, color: 'text-pink-500' },
    { id: 'stats', label: 'Stats', icon: PieChart, color: 'text-purple-500' },
    { id: 'report', label: 'Relatório', icon: TrendingUp, color: 'text-emerald-500' },
    { id: 'installments', label: 'Parcelado', icon: Calendar, color: 'text-blue-500' },
    { id: 'bills', label: 'Boletos', icon: Calendar, color: 'text-orange-500' },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-pink-100">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-3 rounded-full">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Girl Math Finance
                </h1>
                <p className="text-sm text-gray-500">Suas finanças, mas fofo ✨</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-500">Saldo atual</p>
              <p className={`text-xl font-bold ${
                currentMonth.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                R$ {Math.abs(currentMonth.balance).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-pink-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex overflow-x-auto">
            {navigation.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`flex items-center gap-2 px-4 py-3 whitespace-nowrap border-b-2 transition-colors ${
                  currentView === item.id
                    ? `${item.color} border-current`
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-4">
        {currentView === 'dashboard' && (
          <div className="space-y-6">
            <Dashboard
              income={currentMonth.income}
              expenses={currentMonth.expenses}
              balance={currentMonth.balance}
            />
            <TransactionList
              transactions={currentMonth.transactions}
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        )}

        {currentView === 'stats' && (
          <CategoryStats transactions={transactions} />
        )}

        {currentView === 'report' && (
          <MonthlyReport 
            getMonthlyData={getMonthlyData}
            transactions={transactions}
          />
        )}

        {currentView === 'installments' && (
          <InstallmentManager 
            onAddTransaction={addTransaction}
            transactions={transactions}
          />
        )}

        {currentView === 'bills' && (
          <BillReminders 
            onAddTransaction={addTransaction}
          />
        )}
      </main>

      {/* Floating Action Button */}
      <TransactionForm onAddTransaction={addTransaction} />
    </div>
  );
}

export default App;