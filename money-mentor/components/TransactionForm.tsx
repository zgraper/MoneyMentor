
import React, { useState } from 'react';
import type { Transaction, TransactionType } from '../types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants';

interface TransactionFormProps {
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ addTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || parseFloat(amount) <= 0) {
      alert('Please fill in all fields with valid values.');
      return;
    }
    addTransaction({
      description,
      amount: parseFloat(amount),
      type,
      category,
    });
    setDescription('');
    setAmount('');
  };
  
  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-brand-text">Add Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex bg-brand-secondary rounded-lg p-1">
            <button
              type="button"
              onClick={() => {
                setType('expense');
                setCategory(EXPENSE_CATEGORIES[0]);
              }}
              className={`w-full py-2 rounded-md transition-colors duration-200 ${type === 'expense' ? 'bg-brand-primary text-white font-semibold' : 'text-brand-subtext'}`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => {
                setType('income');
                setCategory(INCOME_CATEGORIES[0]);
              }}
              className={`w-full py-2 rounded-md transition-colors duration-200 ${type === 'income' ? 'bg-brand-primary text-white font-semibold' : 'text-brand-subtext'}`}
            >
              Income
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-brand-subtext">Description</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Groceries, Salary"
            className="mt-1 block w-full bg-brand-bg border border-brand-secondary rounded-md shadow-sm py-2 px-3 text-brand-text focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
          />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-brand-subtext">Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="mt-1 block w-full bg-brand-bg border border-brand-secondary rounded-md shadow-sm py-2 px-3 text-brand-text focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
          />
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-brand-subtext">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full bg-brand-bg border border-brand-secondary rounded-md shadow-sm py-2 px-3 text-brand-text focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
