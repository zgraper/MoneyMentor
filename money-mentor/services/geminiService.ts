
import { GoogleGenAI } from "@google/genai";
import type { Transaction } from '../types';

const getGeminiService = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const getFinancialAdvice = async (
  question: string,
  transactions: Transaction[]
): Promise<string> => {
  try {
    const ai = getGeminiService();
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    const balance = totalIncome - totalExpenses;

    const transactionSummary = transactions
      .slice(-10) // Get last 10 transactions
      .map(
        (t) =>
          `- ${t.type === 'income' ? '📈' : '📉'} ${t.description} (${
            t.category
          }): $${t.amount.toFixed(2)}`
      )
      .join('\n');

    const prompt = `
      Here is a summary of my recent financial activity:
      - Total Income: $${totalIncome.toFixed(2)}
      - Total Expenses: $${totalExpenses.toFixed(2)}
      - Current Balance: $${balance.toFixed(2)}

      Recent Transactions:
      ${transactionSummary || 'No recent transactions.'}

      My question is: "${question}"

      Please provide some simple insights or encouragement based on this information.
    `;
    
    const systemInstruction = `You are Money Mentor, a friendly, encouraging, and insightful personal financial coach. Your goal is to help users understand their finances, build confidence, and make achievable decisions. Provide simple, actionable advice. Do not give financial advice that requires a license. Focus on general financial literacy and encouragement based on the data provided. Use markdown for formatting.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching financial advice:", error);
    if (error instanceof Error) {
        return `Sorry, I encountered an error: ${error.message}`;
    }
    return "Sorry, I couldn't get advice right now. Please try again later.";
  }
};
