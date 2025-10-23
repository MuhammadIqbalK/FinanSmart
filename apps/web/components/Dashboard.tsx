'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import TransactionForm from './TransactionForm';
import { API_BASE_URL } from '../lib/api';
import Chatbot from './Chatbot';
import PWAManager from './PWAManager';

interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showTransactionForm, setShowTransactionForm] = useState<'income' | 'expense' | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
    fetchDashboardData(token);
  }, [router]);

  const fetchDashboardData = async (token: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/financial/dashboard`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const handleTransactionSuccess = () => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchDashboardData(token);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PWAManager />
      
      {/* Mobile Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-900">FinanSmart AI</h1>
              <p className="text-sm text-gray-600">Halo, {user?.full_name || user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 active:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {dashboardData ? (
          <div className="space-y-6">
            {/* Summary Cards - Mobile Optimized */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white text-sm font-bold">₿</span>
                  </div>
                  <span className="text-xs text-gray-500">Pemasukan</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  Rp {dashboardData.summary.totalIncome.toLocaleString()}
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white text-sm font-bold">₿</span>
                  </div>
                  <span className="text-xs text-gray-500">Pengeluaran</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  Rp {dashboardData.summary.totalExpenses.toLocaleString()}
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                    dashboardData.summary.netCashflow >= 0 ? 'bg-blue-500' : 'bg-red-500'
                  }`}>
                    <span className="text-white text-sm font-bold">₿</span>
                  </div>
                  <span className="text-xs text-gray-500">Cashflow</span>
                </div>
                <p className={`text-lg font-bold ${
                  dashboardData.summary.netCashflow >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  Rp {dashboardData.summary.netCashflow.toLocaleString()}
                </p>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white text-sm font-bold">%</span>
                  </div>
                  <span className="text-xs text-gray-500">Tabungan</span>
                </div>
                <p className="text-lg font-bold text-gray-900">
                  {dashboardData.summary.savingRate}%
                </p>
              </div>
            </div>

            {/* AI Insights */}
            {dashboardData.aiInsights && dashboardData.aiInsights.length > 0 && (
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 AI Insights</h3>
                <div className="space-y-3">
                  {dashboardData.aiInsights.map((insight: any, index: number) => (
                    <div key={index} className={`p-3 rounded-lg ${
                      insight.type === 'tip' ? 'bg-blue-50 border border-blue-200' : 'bg-yellow-50 border border-yellow-200'
                    }`}>
                      <p className={`text-sm ${
                        insight.type === 'tip' ? 'text-blue-800' : 'text-yellow-800'
                      }`}>
                        {insight.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions - Mobile Optimized */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">⚡ Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowTransactionForm('income')}
                  className="bg-green-500 text-white p-4 rounded-xl hover:bg-green-600 active:bg-green-700 flex flex-col items-center space-y-2"
                >
                  <span className="text-2xl">💰</span>
                  <span className="text-sm font-medium">Tambah Pemasukan</span>
                </button>
                <button 
                  onClick={() => setShowTransactionForm('expense')}
                  className="bg-red-500 text-white p-4 rounded-xl hover:bg-red-600 active:bg-red-700 flex flex-col items-center space-y-2"
                >
                  <span className="text-2xl">💸</span>
                  <span className="text-sm font-medium">Tambah Pengeluaran</span>
                </button>
                <button 
                  onClick={() => router.push('/goals')}
                  className="bg-blue-500 text-white p-4 rounded-xl hover:bg-blue-600 active:bg-blue-700 flex flex-col items-center space-y-2"
                >
                  <span className="text-2xl">🎯</span>
                  <span className="text-sm font-medium">Kelola Goals</span>
                </button>
                <button 
                  onClick={() => setShowChatbot(true)}
                  className="bg-purple-500 text-white p-4 rounded-xl hover:bg-purple-600 active:bg-purple-700 flex flex-col items-center space-y-2"
                >
                  <span className="text-2xl">🤖</span>
                  <span className="text-sm font-medium">Tanya AI</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <p className="text-gray-500">Belum ada data keuangan</p>
            <p className="text-sm text-gray-400 mt-1">Mulai dengan menambah pemasukan atau pengeluaran</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-30">
        <div className="flex justify-around">
          <button className="flex flex-col items-center space-y-1 py-2 text-indigo-600">
            <span className="text-xl">🏠</span>
            <span className="text-xs font-medium">Home</span>
          </button>
          <button 
            onClick={() => router.push('/goals')}
            className="flex flex-col items-center space-y-1 py-2 text-gray-500 hover:text-indigo-600"
          >
            <span className="text-xl">🎯</span>
            <span className="text-xs">Goals</span>
          </button>
          <button 
            onClick={() => setShowChatbot(true)}
            className="flex flex-col items-center space-y-1 py-2 text-gray-500 hover:text-indigo-600"
          >
            <span className="text-xl">🤖</span>
            <span className="text-xs">AI</span>
          </button>
          <button className="flex flex-col items-center space-y-1 py-2 text-gray-500 hover:text-indigo-600">
            <span className="text-xl">📊</span>
            <span className="text-xs">Analisis</span>
          </button>
        </div>
      </nav>

      {/* Transaction Form Modal */}
      {showTransactionForm && (
        <TransactionForm
          type={showTransactionForm}
          onClose={() => setShowTransactionForm(null)}
          onSuccess={handleTransactionSuccess}
        />
      )}

      {/* Chatbot Modal */}
      {showChatbot && (
        <Chatbot onClose={() => setShowChatbot(false)} />
      )}
    </div>
  );
}
