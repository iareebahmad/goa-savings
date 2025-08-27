import React from 'react';
import { TrendingUp, TrendingDown, ShoppingCart, Target, DollarSign, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const budgetPercentage = (user.monthlySpent / user.budget) * 100;
  const remainingBudget = user.budget - user.monthlySpent;

  const stats = [
    {
      title: 'Monthly Budget',
      value: `₹${user.budget.toLocaleString()}`,
      icon: Target,
      color: 'bg-blue-500',
      change: '+5%',
      positive: true
    },
    {
      title: 'Amount Spent',
      value: `₹${user.monthlySpent.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+12%',
      positive: true
    },
    {
      title: 'Remaining Budget',
      value: `₹${remainingBudget.toLocaleString()}`,
      icon: ShoppingCart,
      color: 'bg-orange-500',
      change: '-8%',
      positive: false
    },
    {
      title: 'This Month',
      value: '24 Orders',
      icon: Calendar,
      color: 'bg-purple-500',
      change: '+3%',
      positive: true
    }
  ];

  const recentTransactions = [
    { id: 1, store: 'Blinkit', amount: 450, date: 'Today', items: ['Milk', 'Bread', 'Eggs'] },
    { id: 2, store: 'Zepto', amount: 820, date: 'Yesterday', items: ['Rice', 'Dal', 'Oil'] },
    { id: 3, store: 'Big Basket', amount: 1200, date: '2 days ago', items: ['Fruits', 'Vegetables', 'Snacks'] },
    { id: 4, store: 'Amazon Fresh', amount: 650, date: '3 days ago', items: ['Chicken', 'Fish', 'Prawns'] }
  ];

  const topStores = [
    { name: 'Blinkit', percentage: 35, color: 'bg-green-500' },
    { name: 'Zepto', percentage: 28, color: 'bg-blue-500' },
    { name: 'Big Basket', percentage: 22, color: 'bg-orange-500' },
    { name: 'Amazon Fresh', percentage: 15, color: 'bg-purple-500' }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome back, {user.name}! 👋
        </h1>
        <p className="text-gray-600">Here's your grocery shopping overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                {stat.positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                <span>{stat.change}</span>
              </div>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Budget Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Budget Overview</h2>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Spent: ₹{user.monthlySpent.toLocaleString()}</span>
            <span>Budget: ₹{user.budget.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${
                budgetPercentage > 90 ? 'bg-red-500' : 
                budgetPercentage > 70 ? 'bg-orange-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span className="font-medium">{budgetPercentage.toFixed(1)}%</span>
            <span>100%</span>
          </div>
        </div>
        <div className={`p-3 rounded-lg text-sm ${
          budgetPercentage > 90 ? 'bg-red-50 text-red-700' :
          budgetPercentage > 70 ? 'bg-orange-50 text-orange-700' :
          'bg-green-50 text-green-700'
        }`}>
          {budgetPercentage > 90 
            ? '⚠️ You\'re close to exceeding your budget!'
            : budgetPercentage > 70
            ? '💡 You\'ve used most of your budget this month.'
            : '✅ You\'re on track with your budget!'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div>
                  <h3 className="font-semibold text-gray-800">{transaction.store}</h3>
                  <p className="text-sm text-gray-600">{transaction.items.join(', ')}</p>
                  <p className="text-xs text-gray-500">{transaction.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">₹{transaction.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Stores */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Favorite Stores</h2>
          <div className="space-y-4">
            {topStores.map((store, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${store.color}`}></div>
                  <span className="font-medium text-gray-700">{store.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${store.color}`}
                      style={{ width: `${store.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-8">{store.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;