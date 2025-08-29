import React, { useState } from 'react';
import { Calendar, CreditCard, Plus, Trash2 } from 'lucide-react';
import { Transaction } from '../types';
import { categories } from '../data/categories';
import { formatCurrency } from '../utils/girlMath';

interface Installment {
  id: string;
  name: string;
  totalAmount: number;
  installments: number;
  currentInstallment: number;
  category: string;
  startDate: string;
}

interface InstallmentManagerProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  transactions: Transaction[];
}

export function InstallmentManager({ onAddTransaction }: InstallmentManagerProps) {
  const [installments, setInstallments] = useState<Installment[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    totalAmount: '',
    installments: '',
    category: '',
    startDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.totalAmount || !formData.installments || !formData.category) return;

    const newInstallment: Installment = {
      id: crypto.randomUUID(),
      name: formData.name,
      totalAmount: parseFloat(formData.totalAmount),
      installments: parseInt(formData.installments),
      currentInstallment: 1,
      category: formData.category,
      startDate: formData.startDate
    };

    setInstallments(prev => [...prev, newInstallment]);
    
    // Add first installment as transaction
    const installmentAmount = newInstallment.totalAmount / newInstallment.installments;
    onAddTransaction({
      type: 'expense',
      amount: installmentAmount,
      category: newInstallment.category,
      description: `${newInstallment.name} (1/${newInstallment.installments})`,
      date: new Date().toISOString()
    });

    setFormData({
      name: '',
      totalAmount: '',
      installments: '',
      category: '',
      startDate: new Date().toISOString().split('T')[0]
    });
    setIsAdding(false);
  };

  const payNextInstallment = (installment: Installment) => {
    if (installment.currentInstallment >= installment.installments) return;

    const installmentAmount = installment.totalAmount / installment.installments;
    const nextInstallment = installment.currentInstallment + 1;
    
    onAddTransaction({
      type: 'expense',
      amount: installmentAmount,
      category: installment.category,
      description: `${installment.name} (${nextInstallment}/${installment.installments})`,
      date: new Date().toISOString()
    });

    setInstallments(prev => 
      prev.map(inst => 
        inst.id === installment.id
          ? { ...inst, currentInstallment: nextInstallment }
          : inst
      )
    );
  };

  const deleteInstallment = (id: string) => {
    setInstallments(prev => prev.filter(inst => inst.id !== id));
  };

  const expenseCategories = categories.filter(cat => cat.type === 'expense');

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          💳 Compras Parceladas
        </h2>
        <p className="text-gray-600">
          Organize suas compras em parcelas! 🛍️
        </p>
      </div>

      {/* Add New Installment */}
      {isAdding && (
        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-pink-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Plus className="h-5 w-5 text-pink-500" />
            Nova Compra Parcelada
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da compra
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                placeholder="Ex: Notebook novo, Roupas da Shein..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor total
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.totalAmount}
                  onChange={(e) => setFormData({...formData, totalAmount: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                  placeholder="R$ 0,00"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Parcelas
                </label>
                <input
                  type="number"
                  min="1"
                  max="24"
                  value={formData.installments}
                  onChange={(e) => setFormData({...formData, installments: e.target.value})}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors"
                  placeholder="12x"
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
                Criar Parcelamento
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
          Adicionar Nova Compra Parcelada
        </button>
      )}

      {/* Active Installments */}
      <div className="space-y-4">
        {installments.map(installment => {
          const category = categories.find(c => c.id === installment.category);
          const installmentAmount = installment.totalAmount / installment.installments;
          const isComplete = installment.currentInstallment >= installment.installments;
          const remainingAmount = (installment.installments - installment.currentInstallment) * installmentAmount;

          return (
            <div
              key={installment.id}
              className={`bg-white rounded-2xl p-6 shadow-lg ${isComplete ? 'opacity-75' : ''}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category?.icon || '💳'}</span>
                  <div>
                    <h3 className="font-bold text-gray-800">{installment.name}</h3>
                    <p className="text-sm text-gray-500">
                      {installment.currentInstallment}/{installment.installments} parcelas
                    </p>
                    <p className="text-sm font-medium text-gray-600">
                      {formatCurrency(installmentAmount)} por mês
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-800">
                    {formatCurrency(installment.totalAmount)}
                  </p>
                  {!isComplete && (
                    <p className="text-sm text-gray-500">
                      Faltam {formatCurrency(remainingAmount)}
                    </p>
                  )}
                  <button
                    onClick={() => deleteInstallment(installment.id)}
                    className="mt-2 p-1 text-gray-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Progresso</span>
                  <span className="text-sm font-medium text-gray-800">
                    {Math.round((installment.currentInstallment / installment.installments) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-pink-400 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${(installment.currentInstallment / installment.installments) * 100}%`
                    }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {!isComplete ? (
                  <button
                    onClick={() => payNextInstallment(installment)}
                    className="flex-1 py-2 px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl hover:shadow-md transition-shadow flex items-center justify-center gap-2"
                  >
                    <CreditCard className="h-4 w-4" />
                    Pagar Próxima Parcela
                  </button>
                ) : (
                  <div className="flex-1 py-2 px-4 bg-green-100 text-green-700 rounded-xl flex items-center justify-center gap-2">
                    <Calendar className="h-4 w-4" />
                    ✨ Parcelamento Quitado!
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {installments.length === 0 && !isAdding && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">💳</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Nenhuma compra parcelada
          </h3>
          <p className="text-gray-500">
            Adicione suas compras parceladas para acompanhar!
          </p>
        </div>
      )}
    </div>
  );
}