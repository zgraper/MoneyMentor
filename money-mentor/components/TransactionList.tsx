
import React from 'react';
import type { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  deleteTransaction: (id: string) => void;
}

const TransactionItem: React.FC<{ transaction: Transaction; onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? 'text-brand-income' : 'text-brand-expense';
  const sign = isIncome ? '+' : '-';
  const icon = isIncome ? '📈' : '📉';

  return (
    <li className="flex items-center justify-between bg-brand-surface p-4 rounded-lg hover:bg-brand-secondary transition-colors duration-200">
      <div className="flex items-center">
        <span className="text-2xl mr-4">{icon}</span>
        <div>
          <p className="font-semibold text-brand-text">{transaction.description}</p>
          <p className="text-sm text-brand-subtext">{transaction.category} - {new Date(transaction.date).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="flex items-center">
        <p className={`text-lg font-bold mr-4 ${amountColor}`}>{sign}${transaction.amount.toFixed(2)}</p>
        <button
          onClick={() => onDelete(transaction.id)}
          className="text-gray-500 hover:text-red-500 transition-colors"
          aria-label="Delete transaction"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </li>
  );
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, deleteTransaction }) => {
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-md h-full">
      <h2 className="text-2xl font-bold mb-4 text-brand-text">Recent History</h2>
      {sortedTransactions.length > 0 ? (
        <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {sortedTransactions.map((t) => (
            <TransactionItem key={t.id} transaction={t} onDelete={deleteTransaction} />
          ))}
        </ul>
      ) : (
        <div className="text-center py-10">
          <p className="text-brand-subtext">No transactions yet.</p>
          <p className="text-brand-subtext">Add one to get started!</p>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
