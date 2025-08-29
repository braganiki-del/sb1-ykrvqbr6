import React, { useState, useEffect } from 'react';
import { Bell, Calendar, Plus, Trash2, Check, AlertTriangle } from 'lucide-react';
import { Transaction } from '../types';
import { categories } from '../data/categories';
import { formatCurrency } from '../utils/girlMath';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
  isPaid: boolean;
  isRecurring: boolean;
  frequency: 'monthly' | 'annual';
}

interface BillRemindersProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export function BillReminders({ onAddTransaction }: BillRemindersProps) {
  const [bills, setBills] = useState<Bill[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    dueDate: '',
    category: '',
    isRecurring: false,
    frequency: 'monthly' as 'monthly' | 'annual'
  });

  // Load bills from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('finance-app-bills');
    if (stored) {
      setBills(JSON.parse(stored));
    }
  }, []);

  // Save bills to localStorage
  useEffect(() => {
    localStorage.setItem('finance-app-bills', JSON.stringify(bills));
  }, [bills]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.amount || !formData.dueDate || !formData.category) return;

    const newBill: Bill = {
      id: crypto.randomUUID(),
      name: formData.name,
      amount: parseFloat(formData.amount),
      dueDate: formData.dueDate,
      category: formData.category,
      isPaid: false,
      isRecurring: formData.isRecurring,
      frequency: formData.frequency
    };

    setBills(prev => [...prev, newBill]);
    
    setFormData({
      name: '',
      amount: '',
      dueDate: '',
      category: '',
      isRecurring: false,
      frequency: 'monthly'
    });
    setIsAdding(false);
  };

  const markAsPaid = (bill: Bill) => {
    // Add as transaction
    onAddTransaction({
      type: 'expense',
      amount: bill.amount,
      category: bill.category,
      description: bill.name,
      date: new Date().toISOString()
    });

    if (bill.isRecurring) {
      // Create next month's bill
      const nextMonth = new Date(bill.dueDate);
      if (bill.frequency === 'monthly') {
        nextMonth.setMonth(nextMonth.getMonth() + 1);
      } else {
        nextMonth.setFullYear(nextMonth.getFullYear() + 1);
      }

      setBills(prev => prev.map(b => 
        b.id === bill.id
          ? { ...b, dueDate: nextMonth.toISOString().split('T')[0], isPaid: false }
          : b
      ));
    } else {
      setBills(prev => prev.map(b => 
        b.id === bill.id ? { ...b, isPaid: true } : b
      ));
    }
  };

  const deleteBill = (id: string) => {
    setBills(prev => prev.filter(b => b.id !== id));
  };

  // Filter bills by status
  const upcomingBills = bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    const daysDiff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return !bill.isPaid && daysDiff >= 0 && daysDiff <= 7;
  });

  const overdueBills = bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    return !bill.isPaid && dueDate < today;
  });

  const laterBills = bills.filter(bill => {
    const dueDate = new Date(bill.dueDate);
    const today = new Date();
    const daysDiff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return !bill.isPaid && daysDiff > 7;
  });

  const expenseCategories = categories.filter(cat => cat.type === 'expense');

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          📋 Lembretes de Boletos
        </h2>
        <p className="text-gray-600">
          Nunca mais esqueça um boleto! 💕
        </p>
      </div>

      {/* Alert Summary */}
      {(upcomingBills.length > 0 || overdueBills.length > 0) && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="h-6 w-6 text-amber-600" />
            <h3 className="text-lg font-bold text-amber-800">Atenção! 🚨</h3>
          </div>
          
          {overdueBills.length > 0 && (
            <div className="mb-3 p-3 bg-red-100 rounded-xl">
              <p className="text-red-800 font-semibold">
                ⚠️ {overdueBills.length} boleto{overdueBills.length !== 1 ? 's' : ''} em atraso
              </p>
            </div>
          )}
          
          {upcomingBills.length > 0 && (
            <div className="p-3 bg-amber-100 rounded-xl">
              <p className="text-amber-800 font-semibold">
                ⏰ {upcomingBills.length} boleto{upcomingBills.length !== 1 ? 's' : ''} vencendo esta semana
              </p>
            </div>
          )}
        </div>
      )}

      {/* Add New Bill */}
      {isAdding && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-pink-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Plus className="h-5 w-5 text-pink-500" />
            Novo Boleto
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do boleto
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                placeholder="Ex: Energia, Internet, Cartão..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                  placeholder="R$ 0,00"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vencimento
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                required
              >
                <option value="">Selecione uma categoria</option>
                {expenseCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="recurring"
                checked={formData.isRecurring}
                onChange={(e) => setFormData({...formData, isRecurring: e.target.checked})}
                className="h-5 w-5 text-pink-500 rounded focus:ring-pink-400"
              />
              <label htmlFor="recurring" className="text-sm text-gray-700">
                Boleto recorrente
              </label>
              
              {formData.isRecurring && (
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({...formData, frequency: e.target.value as 'monthly' | 'annual'})}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="monthly">Mensal</option>
                  <option value="annual">Anual</option>
                </select>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="flex-1 py-3 px-4 border-2 border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Adicionar Boleto
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Button */}
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full py-4 border-2 border-dashed border-pink-300 text-pink-600 rounded-xl hover:bg-pink-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Adicionar Novo Boleto
        </button>
      )}

      {/* Overdue Bills */}
      {overdueBills.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border-l-4 border-red-400">
          <h3 className="text-lg font-bold text-red-700 mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            ⚠️ Boletos em Atraso
          </h3>
          
          <div className="space-y-3">
            {overdueBills.map(bill => {
              const category = categories.find(c => c.id === bill.category);
              const daysLate = Math.ceil((new Date().getTime() - new Date(bill.dueDate).getTime()) / (1000 * 60 * 60 * 24));
              
              return (
                <div key={bill.id} className="bg-red-50 p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{category?.icon || '📄'}</span>
                      <div>
                        <p className="font-semibold text-red-800">{bill.name}</p>
                        <p className="text-sm text-red-600">
                          {daysLate} dia{daysLate !== 1 ? 's' : ''} em atraso
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-red-700">
                        {formatCurrency(bill.amount)}
                      </span>
                      <button
                        onClick={() => markAsPaid(bill)}
                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteBill(bill.id)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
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

      {/* Upcoming Bills */}
      {upcomingBills.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border-l-4 border-amber-400">
          <h3 className="text-lg font-bold text-amber-700 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            📅 Vencendo Esta Semana
          </h3>
          
          <div className="space-y-3">
            {upcomingBills.map(bill => {
              const category = categories.find(c => c.id === bill.category);
              const dueDate = new Date(bill.dueDate);
              const daysUntil = Math.ceil((dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              
              return (
                <div key={bill.id} className="bg-amber-50 p-4 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{category?.icon || '📄'}</span>
                      <div>
                        <p className="font-semibold text-amber-800">{bill.name}</p>
                        <p className="text-sm text-amber-600">
                          Vence em {daysUntil} dia{daysUntil !== 1 ? 's' : ''}
                        </p>
                        <p className="text-xs text-amber-600">
                          {dueDate.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-amber-700">
                        {formatCurrency(bill.amount)}
                      </span>
                      <button
                        onClick={() => markAsPaid(bill)}
                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteBill(bill.id)}
                        className="p-2 text-amber-600 hover:bg-amber-100 rounded-lg transition-colors"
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

      {/* Later Bills */}
      {laterBills.length > 0 && (
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            📋 Próximos Boletos
          </h3>
          
          <div className="space-y-3">
            {laterBills
              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
              .map(bill => {
                const category = categories.find(c => c.id === bill.category);
                const dueDate = new Date(bill.dueDate);
                
                return (
                  <div key={bill.id} className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{category?.icon || '📄'}</span>
                        <div>
                          <p className="font-semibold text-gray-800">{bill.name}</p>
                          <p className="text-sm text-gray-600">
                            {dueDate.toLocaleDateString('pt-BR')}
                          </p>
                          {bill.isRecurring && (
                            <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full mt-1">
                              🔄 {bill.frequency === 'monthly' ? 'Mensal' : 'Anual'}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-700">
                          {formatCurrency(bill.amount)}
                        </span>
                        <button
                          onClick={() => markAsPaid(bill)}
                          className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteBill(bill.id)}
                          className="p-2 text-gray-500 hover:bg-gray-200 rounded-lg transition-colors"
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

      {/* Add Button */}
      {!isAdding && (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full py-4 border-2 border-dashed border-pink-300 text-pink-600 rounded-xl hover:bg-pink-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Adicionar Novo Boleto
        </button>
      )}

      {bills.length === 0 && !isAdding && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Nenhum boleto cadastrado
          </h3>
          <p className="text-gray-500">
            Adicione seus boletos para nunca mais esquecer!
          </p>
        </div>
      )}
    </div>
  );
}