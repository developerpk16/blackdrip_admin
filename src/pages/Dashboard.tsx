import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  Users,
  Package,
  DollarSign,
  ShoppingCart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";
import { getOrderCount, getProductCount } from "../api";

const Dashboard: React.FC = () => {
  const [orders, setOrders] = useState<{ count: number }>({ count: 0 });
  const [productsCount, setProductCount] = useState<{ count: number }>({
    count: 0,
  });

  useEffect(() => {
    ordersCount();
    productsCountFn();
  }, []);

  const ordersCount = async () => {
    try {
      const ORDER_COUNT = await getOrderCount();
      setOrders({ count: ORDER_COUNT.count });
    } catch (error: any) {
      console.error("Failed to fetch order count :", error.message);
      setOrders({ count: 0 });
    }
  };

  const productsCountFn = async () => {
    try {
      const PRODUCT_COUNT = await getProductCount();
      setProductCount({ count: PRODUCT_COUNT.count });
    } catch (error: any) {
      console.error("Failed to fetch Product count :", error.message);
      setProductCount({ count: 0 });
    }
  };

  const stats = [
    {
      label: "Orders",
      value: orders.count,
      icon: ShoppingCart,
      path: "/orders",
    },
    {
      label: "Products",
      value: productsCount.count,
      icon: Package,
      path: "/products",
    },
  ];

  const recentOrders = [
    {
      id: "#1234",
      customer_name: "John Doe",
      price: "$125.00",
      status: "delivered",
    },
    {
      id: "#1235",
      customer_name: "Jane Smith",
      price: "$89.50",
      status: "shipped",
    },
    {
      id: "#1236",
      customer_name: "Mike Johnson",
      price: "$234.75",
      status: "pending",
    },
    {
      id: "#1237",
      customer_name: "Sarah Wilson",
      price: "$156.25",
      status: "delivered",
    },
  ];

  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome back! Here's what's happening with your store today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="dashboard-stat-card"
              onClick={() => navigate(stat.path)}
              style={{ cursor: "pointer" }}
            >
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
        {/* Recent Orders */}
        <div className="dashboard-chart-card">
          <h3 className="dashboard-chart-title">Today Orders</h3>
          <div className="dashboard-activity-list">
            {recentOrders.map((order) => (
              <div key={order.id} className="dashboard-activity-item">
                <div className="dashboard-activity-dot"></div>
                <div className="dashboard-activity-text">
                  <div>
                    {order.id} - {order.customer_name}
                  </div>
                  <div>{order.price}</div>
                </div>
                <div
                  className={`dashboard-activity-time status-${order.status}`}
                >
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
