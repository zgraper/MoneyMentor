
import React, { useMemo } from 'react';
import type { Transaction } from '../types';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface CategoryChartProps {
  transactions: Transaction[];
}

const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#F97316', '#EC4899', '#F59E0B', '#14B8A6', '#6366F1'];

const CategoryChart: React.FC<CategoryChartProps> = ({ transactions }) => {
  const expenseData = useMemo(() => {
    const expenseByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        if (!acc[t.category]) {
          acc[t.category] = 0;
        }
        acc[t.category] += t.amount;
        return acc;
      }, {} as { [key: string]: number });

    return Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-md h-[400px]">
      <h2 className="text-2xl font-bold mb-4 text-brand-text">Expense Breakdown</h2>
      {expenseData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                borderColor: '#374151'
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-full">
            <p className="text-brand-subtext">No expense data to display.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryChart;
