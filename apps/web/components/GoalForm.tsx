'use client';

import { useState, useEffect } from 'react';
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

interface GoalFormProps {
  onClose: () => void;
  onSuccess: () => void;
  goal?: Goal;
}

const goalTemplates = [
  { name: 'Dana Darurat', amount: 10000000, months: 12, priority: 'High' },
  { name: 'Beli Rumah', amount: 500000000, months: 60, priority: 'High' },
  { name: 'Beli Kendaraan', amount: 150000000, months: 24, priority: 'Medium' },
  { name: 'Dana Pendidikan Anak', amount: 200000000, months: 120, priority: 'High' },
  { name: 'Dana Pernikahan', amount: 50000000, months: 18, priority: 'Medium' },
  { name: 'Liburan', amount: 15000000, months: 6, priority: 'Low' },
  { name: 'Dana Pensiun', amount: 1000000000, months: 300, priority: 'High' },
];

export default function GoalForm({ onClose, onSuccess, goal }: GoalFormProps) {
  const [formData, setFormData] = useState({
    goal_name: goal?.goal_name || '',
    target_amount: goal?.target_amount || 0,
    target_date: goal?.target_date ? goal.target_date.split('T')[0] : '',
    current_savings: goal?.current_savings || 0,
    priority: goal?.priority || 'Medium',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const endpoint = goal ? `/api/goals/${goal.id}` : '/api/goals';
      const method = goal ? 'PUT' : 'POST';
      
      // Convert date to ISO-8601 format
      const submitData = {
        ...formData,
        target_date: new Date(formData.target_date || 'date is not valid').toISOString()
      };
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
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

  const handleTemplateSelect = (template: typeof goalTemplates[0]) => {
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + template.months);
    
    setFormData(prev => ({
      ...prev,
      goal_name: template.name,
      target_amount: template.amount,
      target_date: targetDate.toISOString().split('T')[0],
      priority: template.priority,
    }));
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              {goal ? 'Edit Goal' : 'Create New Goal'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {/* Goal Templates */}
          {!goal && (
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Quick Templates:</p>
              <div className="grid grid-cols-2 gap-2">
                {goalTemplates.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => handleTemplateSelect(template)}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded hover:bg-gray-200 text-left"
                  >
                    <div className="font-medium">{template.name}</div>
                    <div className="text-gray-500">Rp {template.amount.toLocaleString()}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="goal_name" className="block text-sm font-medium text-gray-700">
                Goal Name
              </label>
              <input
                type="text"
                id="goal_name"
                name="goal_name"
                required
                value={formData.goal_name}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
                placeholder="Enter goal name"
              />
            </div>

            <div>
              <label htmlFor="target_amount" className="block text-sm font-medium text-gray-700">
                Target Amount (Rp)
              </label>
              <input
                type="number"
                id="target_amount"
                name="target_amount"
                required
                value={formData.target_amount}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
                placeholder="Enter target amount"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label htmlFor="target_date" className="block text-sm font-medium text-gray-700">
                Target Date
              </label>
              <input
                type="date"
                id="target_date"
                name="target_date"
                required
                value={formData.target_date}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
              />
            </div>

            <div>
              <label htmlFor="current_savings" className="block text-sm font-medium text-gray-700">
                Current Savings (Rp)
              </label>
              <input
                type="number"
                id="current_savings"
                name="current_savings"
                value={formData.current_savings}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
                placeholder="Enter current savings"
                min="0"
                step="1000"
              />
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-900"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : (goal ? 'Update' : 'Create')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
