import React from 'react';
import { TrendingUp, Users, Package, DollarSign, ShoppingCart } from 'lucide-react';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Orders', value: '1,234', icon: ShoppingCart, change: '+8%' },
    { label: 'Customers', value: '2,543', icon: Users, change: '+15%' },
    { label: 'Products', value: '157', icon: Package, change: '+3%' }
  ];

  const recentOrders = [
    { id: '#1234', customer: 'John Doe', amount: '$125.00', status: 'delivered' },
    { id: '#1235', customer: 'Jane Smith', amount: '$89.50', status: 'shipped' },
    { id: '#1236', customer: 'Mike Johnson', amount: '$234.75', status: 'pending' },
    { id: '#1237', customer: 'Sarah Wilson', amount: '$156.25', status: 'delivered' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="dashboard-stat-card">
              <div className="dashboard-stat-header">
                <div className="dashboard-stat-title">{stat.label}</div>
                <Icon className="dashboard-stat-icon" size={24} />
              </div>
              <div className="dashboard-stat-value">{stat.value}</div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-charts">
        {/* Sales Chart */}
        <div className="dashboard-chart-card">
          <h3 className="dashboard-chart-title">Sales Overview</h3>
          <div className="dashboard-chart-placeholder">
            <div>
              <TrendingUp size={48} />
              <p>Sales chart placeholder</p>
              <p>Revenue trending upward</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="dashboard-chart-card">
          <h3 className="dashboard-chart-title">Recent Orders</h3>
          <div className="dashboard-activity-list">
            {recentOrders.map((order) => (
              <div key={order.id} className="dashboard-activity-item">
                <div className="dashboard-activity-dot"></div>
                <div className="dashboard-activity-text">
                  <div>{order.id} - {order.customer}</div>
                  <div>{order.amount}</div>
                </div>
                <div className={`dashboard-activity-time status-${order.status}`}>
                  {order.status}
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