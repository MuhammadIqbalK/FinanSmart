'use client';

import { useState } from 'react';

interface SavingsModalProps {
  goalId: string;
  goalName: string;
  currentSavings: number;
  targetAmount: number;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}

export default function SavingsModal({ 
  goalId, 
  goalName, 
  currentSavings, 
  targetAmount, 
  onClose, 
  onSuccess 
}: SavingsModalProps) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const savingsAmount = parseFloat(amount);
      
      if (isNaN(savingsAmount) || savingsAmount <= 0) {
        throw new Error('Please enter a valid amount');
      }

      if (savingsAmount + currentSavings > targetAmount) {
        throw new Error('Amount exceeds target goal');
      }

      onSuccess(savingsAmount);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const remainingAmount = targetAmount - currentSavings;
  const progressPercentage = (currentSavings / targetAmount) * 100;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-4 border w-full max-w-sm shadow-lg rounded-xl bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              💰 Add Savings
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Goal Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-gray-900 mb-2">{goalName}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Current Savings:</span>
                <span className="font-medium text-gray-900">Rp {currentSavings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Target Amount:</span>
                <span className="font-medium text-gray-900">Rp {targetAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Remaining:</span>
                <span className="font-medium text-gray-900">Rp {remainingAmount.toLocaleString()}</span>
              </div>
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{progressPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                Amount to Add (Rp)
              </label>
              <input
                type="number"
                id="amount"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg py-3 px-4 text-gray-900"
                placeholder="Enter amount"
                min="0"
                step="1000"
                max={remainingAmount}
              />
              <p className="text-xs text-gray-500 mt-1">
                Maximum: Rp {remainingAmount.toLocaleString()}
              </p>
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 active:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Adding...' : 'Add Savings'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
