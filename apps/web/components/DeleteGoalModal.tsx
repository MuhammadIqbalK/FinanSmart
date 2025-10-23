'use client';

import { useState } from 'react';
import { API_BASE_URL } from '../lib/api';

interface Goal {
  id: string;
  goal_name: string;
  target_amount: number;
  target_date: string;
  current_savings: number;
  priority: string;
  status: string;
  progress: number;
  months_remaining: number;
  monthly_target: number;
  status_text: string;
}

interface DeleteGoalModalProps {
  goal: Goal;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteGoalModal({ goal, onClose, onSuccess }: DeleteGoalModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmText, setConfirmText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (confirmText !== 'DELETE') {
        throw new Error('Please type DELETE to confirm');
      }

      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/goals/${goal.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete goal');
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete goal');
    } finally {
      setLoading(false);
    }
  };

  const progressPercentage = (goal.current_savings / goal.target_amount) * 100;
  const remainingAmount = goal.target_amount - goal.current_savings;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-4 border w-full max-w-sm shadow-lg rounded-xl bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-red-600">
              🗑️ Delete Goal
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
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-red-900 mb-2">{goal.goal_name}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-red-700">Current Savings:</span>
                <span className="font-medium text-red-900">Rp {goal.current_savings.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Target Amount:</span>
                <span className="font-medium text-red-900">Rp {goal.target_amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Progress:</span>
                <span className="font-medium text-red-900">{progressPercentage.toFixed(1)}%</span>
              </div>
              <div className="mt-2">
                <div className="w-full bg-red-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Warning: This action cannot be undone
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>Deleting this goal will permanently remove:</p>
                  <ul className="list-disc list-inside mt-1">
                    <li>All progress data</li>
                    <li>Savings history</li>
                    <li>Goal configuration</li>
                  </ul>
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
              <label htmlFor="confirmText" className="block text-sm font-medium text-gray-700 mb-1">
                Type <span className="font-mono font-bold text-red-600">DELETE</span> to confirm
              </label>
              <input
                type="text"
                id="confirmText"
                required
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 text-lg py-3 px-4 text-gray-900"
                placeholder="Type DELETE here"
              />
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
                disabled={loading || confirmText !== 'DELETE'}
                className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Deleting...' : 'Delete Goal'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
