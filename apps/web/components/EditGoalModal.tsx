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

interface EditGoalModalProps {
  goal: Goal;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditGoalModal({ goal, onClose, onSuccess }: EditGoalModalProps) {
  const [formData, setFormData] = useState({
    goal_name: goal.goal_name,
    target_amount: goal.target_amount,
    target_date: goal.target_date.split('T')[0],
    current_savings: goal.current_savings,
    priority: goal.priority,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      
      // Convert date to ISO-8601 format
      const submitData = {
        ...formData,
        target_date: new Date(formData.target_date).toISOString()
      };
      
      const response = await fetch(`${API_BASE_URL}/api/goals/${goal.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update goal');
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update goal');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'target_amount' || name === 'current_savings' ? parseFloat(value) || 0 : value
    }));
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-4 mx-auto p-4 border w-full max-w-sm shadow-lg rounded-xl bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              ✏️ Edit Goal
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

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="goal_name" className="block text-sm font-medium text-gray-700 mb-1">
                Goal Name
              </label>
              <input
                type="text"
                id="goal_name"
                name="goal_name"
                required
                value={formData.goal_name}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg py-3 px-4 text-gray-900"
                placeholder="Enter goal name"
              />
            </div>

            <div>
              <label htmlFor="target_amount" className="block text-sm font-medium text-gray-700 mb-1">
                Target Amount (Rp)
              </label>
              <input
                type="number"
                id="target_amount"
                name="target_amount"
                required
                value={formData.target_amount}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg py-3 px-4 text-gray-900"
                placeholder="Enter target amount"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label htmlFor="target_date" className="block text-sm font-medium text-gray-700 mb-1">
                Target Date
              </label>
              <input
                type="date"
                id="target_date"
                name="target_date"
                required
                value={formData.target_date}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg py-3 px-4 text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="current_savings" className="block text-sm font-medium text-gray-700 mb-1">
                Current Savings (Rp)
              </label>
              <input
                type="number"
                id="current_savings"
                name="current_savings"
                value={formData.current_savings}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg py-3 px-4 text-gray-900"
                placeholder="Enter current savings"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg py-3 px-4 text-gray-900"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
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
                className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Updating...' : 'Update Goal'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
