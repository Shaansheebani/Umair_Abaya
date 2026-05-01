import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Menu, X } from 'lucide-react';
import AllProductsDash from './AllProductsDash'; // 👈 Import your All Products component here
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'all-products'

  // Dummy data
  const ordersData = [
    { month: 'Jan', orders: 30 },
    { month: 'Feb', orders: 45 },
    { month: 'Mar', orders: 60 },
    { month: 'Apr', orders: 40 },
  ];
  const salesData = [
    { month: 'Jan', sales: 10000 },
    { month: 'Feb', sales: 15000 },
    { month: 'Mar', sales: 20000 },
    { month: 'Apr', sales: 18000 },
  ];
  const returnsData = [
    { month: 'Jan', returns: 2 },
    { month: 'Feb', returns: 1 },
    { month: 'Mar', returns: 3 },
    { month: 'Apr', returns: 2 },
  ];

  const handleNavigation = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 right-0 transform ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50 w-64 bg-white shadow-lg p-6 flex flex-col justify-between md:relative md:translate-x-0 md:right-auto`}>
        <div>
          <button onClick={() => handleNavigation('dashboard')} className="text-2xl cursor-pointer font-bold text-slate-800 md:mt-0 mt-10 mb-1">Admin Panel</button>
          <nav className="space-y-4 md:mt-4 mt-1">
            <button
              onClick={() => handleNavigation('all-products')}
              className="block w-full text-left text-gray-700 font-medium hover:bg-blue-100 hover:text-slate-800 cursor-pointer px-4 py-2 rounded transition"
            >
              All Products
            </button>
            <button
              onClick={() => handleNavigation('orders')}
              className="block w-full text-left text-gray-700 font-medium hover:bg-blue-100 hover:text-slate-800 cursor-pointer px-4 py-2 rounded transition"
            >
              All Orders
            </button>
            <button
              onClick={() => handleNavigation('categories')}
              className="block w-full text-left text-gray-700 font-medium hover:bg-blue-100 hover:text-slate-800 cursor-pointer px-4 py-2 rounded transition"
            >
              All Categories
            </button>
            <button
              onClick={() => navigate('/')}
              className="block w-full cursor-pointer text-center bg-slate-700 hover:bg-slate-800 text-white font-semibold py-2 rounded mt-2"
            >
              Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-black text-white p-2 rounded-md shadow"
        >
          {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:ml-4">
        {activeTab === 'dashboard' && (
          <>
          <h1 className='text-3xl text-center font-bold mb-6 text-black'>Welcome to Admin Dashboard</h1>
            {/* Dashboard Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { title: "Total Products", value: 120, color: "bg-blue-100", textColor: "text-blue-600" },
                { title: "Total Orders", value: 340, color: "bg-green-100", textColor: "text-green-600" },
                { title: "Total Sales", value: "₹85,000", color: "bg-yellow-100", textColor: "text-yellow-600" },
                { title: "Product Returns", value: 8, color: "bg-red-100", textColor: "text-red-600" },
              ].map((card, idx) => (
                <div key={idx} className={`p-6 rounded-xl shadow-md hover:shadow-lg transition ${card.color}`}>
                  <h2 className="text-sm font-medium text-gray-500">{card.title}</h2>
                  <p className={`text-2xl font-bold mt-2 ${card.textColor}`}>{card.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Orders Chart */}
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Orders Overview</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ordersData}>
                    <XAxis dataKey="month" stroke="#888888" />
                    <YAxis stroke="#888888" />
                    <Tooltip />
                    <Bar dataKey="orders" fill="#4F46E5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Sales Chart */}
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Sales Overview</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <XAxis dataKey="month" stroke="#888888" />
                    <YAxis stroke="#888888" />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={3} dot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Returns Chart */}
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition lg:col-span-2">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">Product Returns</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={returnsData}>
                    <XAxis dataKey="month" stroke="#888888" />
                    <YAxis stroke="#888888" />
                    <Tooltip />
                    <Bar dataKey="returns" fill="#EF4444" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* Render All Products */}
        {activeTab === 'all-products' && <AllProductsDash />}
        
        {/* (Optional) You can create more tabs like 'orders' or 'categories' */}
      </div>
    </div>
  );
};

export default Dashboard;
