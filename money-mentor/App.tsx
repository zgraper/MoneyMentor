
import React, { useState, useEffect } from 'react';
import type { Transaction } from './types';
import Header from './components/Header';
import Summary from './components/Summary';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import CategoryChart from './components/CategoryChart';
import AiCoach from './components/AiCoach';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const localData = localStorage.getItem('transactions');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse transactions from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('transactions', JSON.stringify(transactions));
    } catch (error) {
      console.error("Could not save transactions to localStorage", error);
    }
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setTransactions(prev => [...prev, newTransaction]);
  };
  
  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };


  return (
    <div className="min-h-screen bg-brand-bg font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <Summary transactions={transactions} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1">
            <TransactionForm addTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <CategoryChart transactions={transactions} />
          </div>
          <div>
            <AiCoach transactions={transactions} />
          </div>
        </div>
        
        <footer className="text-center text-brand-subtext mt-12 pb-8">
          <p>&copy; {new Date().getFullYear()} Money Mentor. Your smart financial coach.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
