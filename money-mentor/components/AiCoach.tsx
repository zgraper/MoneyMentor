
import React, { useState } from 'react';
import { getFinancialAdvice } from '../services/geminiService';
import type { Transaction } from '../types';

interface AiCoachProps {
  transactions: Transaction[];
}

const AiCoach: React.FC<AiCoachProps> = ({ transactions }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleAsk = async () => {
    if (!question.trim()) {
      alert('Please enter a question.');
      return;
    }
    setIsLoading(true);
    setResponse('');
    try {
      const advice = await getFinancialAdvice(question, transactions);
      setResponse(advice);
    } catch (error) {
      setResponse('Sorry, there was an error getting advice. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-brand-surface p-6 rounded-xl shadow-md h-full flex flex-col">
      <h2 className="text-2xl font-bold mb-4 text-brand-text">AI Money Coach</h2>
      <div className="flex-grow overflow-y-auto mb-4 p-4 bg-brand-bg rounded-lg prose prose-invert max-w-none">
        {isLoading && <p className="text-brand-subtext animate-pulse">Your coach is thinking...</p>}
        {response ? (
            <div dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }} />
        ) : (
            !isLoading && <p className="text-brand-subtext">Ask a question about your finances to get started. For example: "How can I save more?" or "Am I spending too much on food?"</p>
        )}
      </div>
      <div className="flex space-x-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your coach..."
          className="flex-grow bg-brand-bg border border-brand-secondary rounded-md shadow-sm py-2 px-3 text-brand-text focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
          disabled={isLoading}
          onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleAsk()}
        />
        <button
          onClick={handleAsk}
          disabled={isLoading}
          className="bg-brand-primary hover:bg-brand-primary-hover text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 disabled:bg-brand-secondary disabled:cursor-not-allowed"
        >
          {isLoading ? 'Asking...' : 'Ask'}
        </button>
      </div>
    </div>
  );
};

export default AiCoach;
