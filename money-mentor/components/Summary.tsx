
import React, { useMemo } from 'react';
import type { Transaction } from '../types';

interface SummaryProps {
  transactions: Transaction[];
}

const SummaryCard: React.FC<{ title: string; amount: number; colorClass: string }> = ({ title, amount, colorClass }) => (
    <div className="bg-brand-surface rounded-xl p-6 shadow-md flex-1 min-w-[200px]">
      <h3 className="text-lg font-semibold text-brand-subtext mb-2">{title}</h3>
      <p className={`text-4xl font-bold ${colorClass}`}>${amount.toFixed(2)}</p>
    </div>
);

const Summary: React.FC<SummaryProps> = ({ transactions }) => {
  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard title="Total Income" amount={totalIncome} colorClass="text-brand-income" />
        <SummaryCard title="Total Expenses" amount={totalExpenses} colorClass="text-brand-expense" />
        <SummaryCard title="Balance" amount={balance} colorClass={balance >= 0 ? 'text-brand-text' : 'text-brand-expense'} />
    </div>
  );
};

export default Summary;
