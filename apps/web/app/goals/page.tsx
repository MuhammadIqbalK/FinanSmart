'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GoalForm from '../../components/GoalForm';
import SavingsModal from '../../components/SavingsModal';
import EditGoalModal from '../../components/EditGoalModal';
import DeleteGoalModal from '../../components/DeleteGoalModal';
import { API_BASE_URL } from '../../lib/api';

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

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showSavingsModal, setShowSavingsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | undefined>(undefined);
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>(undefined);
  const [deletingGoal, setDeletingGoal] = useState<Goal | undefined>(undefined);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchGoals(token);
  }, [router]);

  const fetchGoals = async (token: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/goals`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch goals');
      }

      const data = await response.json();
      setGoals(data.goals);
    } catch (error) {
      console.error('Error fetching goals:', error);
      setError('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const handleGoalSuccess = () => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchGoals(token);
    }
  };

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setShowEditModal(true);
  };

  const handleOpenSavingsModal = (goal: Goal) => {
    setSelectedGoal(goal);
    setShowSavingsModal(true);
  };

  const handleOpenDeleteModal = (goal: Goal) => {
    setDeletingGoal(goal);
    setShowDeleteModal(true);
  };

  const handleAddSavings = async (goalId: string, amount: number) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/goals/${goalId}/savings`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add savings');
      }

      // Refresh goals list
      if (token) {
        fetchGoals(token);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add savings');
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    if (!confirm('Are you sure you want to delete this goal?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/goals/${goalId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete goal');
      }

      handleGoalSuccess();
    } catch (error) {
      console.error('Error deleting goal:', error);
      setError('Failed to delete goal');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'On Track': return 'bg-blue-100 text-blue-800';
      case 'Behind': return 'bg-yellow-100 text-yellow-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading goals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Financial Goals</h1>
              <p className="text-gray-600">Track and manage your financial objectives</p>
            </div>
            <button
              onClick={() => setShowGoalForm(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
            >
              Create Goal
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {goals.length === 0 ? (
          <div className="text-center py-12">
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No goals yet</h3>
            <p className="text-gray-500 mb-4">Create your first financial goal to get started</p>
            <button
              onClick={() => setShowGoalForm(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
            >
              Create Your First Goal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">{goal.goal_name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(goal.priority)}`}>
                      {goal.priority}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(goal.progress, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Target:</span>
                      <span className="font-semibold text-gray-900">Rp {goal.target_amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Saved:</span>
                      <span className="font-semibold text-gray-900">Rp {goal.current_savings.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Remaining:</span>
                      <span className="font-semibold text-gray-900">Rp {(goal.target_amount - goal.current_savings).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monthly Target:</span>
                      <span className="font-semibold text-red-500">Rp {goal.monthly_target.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(goal.status_text)}`}>
                        {goal.status_text}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button
                      onClick={() => handleOpenSavingsModal(goal)}
                      className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700"
                    >
                      Add Savings
                    </button>
                    <button
                      onClick={() => handleEditGoal(goal)}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleOpenDeleteModal(goal)}
                      className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Goal Form Modal */}
      {showGoalForm && (
        <GoalForm
          onClose={() => {
            setShowGoalForm(false);
            setEditingGoal(undefined);
          }}
          onSuccess={handleGoalSuccess}
        />
      )}

      {/* Edit Goal Modal */}
      {showEditModal && editingGoal && (
        <EditGoalModal
          goal={editingGoal}
          onClose={() => {
            setShowEditModal(false);
            setEditingGoal(undefined);
          }}
          onSuccess={handleGoalSuccess}
        />
      )}

      {/* Delete Goal Modal */}
      {showDeleteModal && deletingGoal && (
        <DeleteGoalModal
          goal={deletingGoal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeletingGoal(undefined);
          }}
          onSuccess={handleGoalSuccess}
        />
      )}

      {/* Savings Modal */}
      {showSavingsModal && selectedGoal && (
        <SavingsModal
          goalId={selectedGoal.id}
          goalName={selectedGoal.goal_name}
          currentSavings={selectedGoal.current_savings}
          targetAmount={selectedGoal.target_amount}
          onClose={() => {
            setShowSavingsModal(false);
            setSelectedGoal(undefined);
          }}
          onSuccess={(amount) => {
            handleAddSavings(selectedGoal.id, amount);
            setShowSavingsModal(false);
            setSelectedGoal(undefined);
          }}
        />
      )}
    </div>
  );
}
