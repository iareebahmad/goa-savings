import React from 'react';
import { TrendingUp, TrendingDown, PieChart, BarChart3, Calendar, DollarSign } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Analytics: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const monthlyData = [
    { month: 'Jan', spent: 3200, budget: 5000 },
    { month: 'Feb', spent: 2800, budget: 5000 },
    { month: 'Mar', spent: 3600, budget: 5000 },
    { month: 'Apr', spent: 2400, budget: 5000 },
    { month: 'May', spent: 4200, budget: 5000 },
    { month: 'Jun', spent: 2800, budget: 5000 },
  ];

  const categorySpending = [
    { category: 'Vegetables', amount: 1200, percentage: 43, color: 'bg-green-500' },
    { category: 'Fruits', amount: 800, percentage: 29, color: 'bg-blue-500' },
    { category: 'Dairy', amount: 400, percentage: 14, color: 'bg-orange-500' },
    { category: 'Meat', amount: 400, percentage: 14, color: 'bg-purple-500' },
  ];

  const storeComparison = [
    { store: 'Blinkit', orders: 12, avgSaving: 85, totalSaved: 1020 },
    { store: 'Zepto', orders: 8, avgSaving: 65, totalSaved: 520 },
    { store: 'Big Basket', orders: 6, avgSaving: 95, totalSaved: 570 },
    { store: 'Amazon Fresh', orders: 4, avgSaving: 75, totalSaved: 300 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Analytics & Insights</h1>
        <p className="text-gray-600">Detailed analysis of your grocery spending patterns</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500">
              <DollarSign className="text-white" size={24} />
            </div>
            <div className="text-green-600 text-sm font-medium flex items-center">
              <TrendingUp size={16} className="mr-1" />
              +12%
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Total Saved</h3>
          <p className="text-2xl font-bold text-gray-800">₹2,410</p>
          <p className="text-sm text-gray-500 mt-1">vs regular prices</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500">
              <BarChart3 className="text-white" size={24} />
            </div>
            <div className="text-red-600 text-sm font-medium flex items-center">
              <TrendingDown size={16} className="mr-1" />
              -5%
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Avg Order Value</h3>
          <p className="text-2xl font-bold text-gray-800">₹875</p>
          <p className="text-sm text-gray-500 mt-1">per transaction</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-orange-500">
              <Calendar className="text-white" size={24} />
            </div>
            <div className="text-green-600 text-sm font-medium flex items-center">
              <TrendingUp size={16} className="mr-1" />
              +8%
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Orders This Month</h3>
          <p className="text-2xl font-bold text-gray-800">24</p>
          <p className="text-sm text-gray-500 mt-1">vs last month</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-purple-500">
              <PieChart className="text-white" size={24} />
            </div>
            <div className="text-green-600 text-sm font-medium flex items-center">
              <TrendingUp size={16} className="mr-1" />
              +3%
            </div>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">Best Store Usage</h3>
          <p className="text-2xl font-bold text-gray-800">78%</p>
          <p className="text-sm text-gray-500 mt-1">optimal choices</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Spending Trend */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Spending Trend</h2>
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">₹{data.spent.toLocaleString()}</span>
                    <span className="text-gray-400">₹{data.budget.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        data.spent > data.budget ? 'bg-red-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min((data.spent / data.budget) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Category Spending</h2>
          <div className="space-y-4">
            {categorySpending.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                  <span className="font-medium text-gray-700">{category.category}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${category.color}`}
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-800">₹{category.amount}</div>
                    <div className="text-xs text-gray-500">{category.percentage}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Performance */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Store Performance & Savings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Store</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Orders</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Avg Saving</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Total Saved</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Performance</th>
              </tr>
            </thead>
            <tbody>
              {storeComparison.map((store, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="font-medium text-gray-800">{store.store}</div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {store.orders}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-green-600 font-medium">₹{store.avgSaving}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="font-bold text-gray-800">₹{store.totalSaved}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="h-2 rounded-full bg-green-500"
                          style={{ width: `${(store.totalSaved / 1020) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">
                        {Math.round((store.totalSaved / 1020) * 100)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;