import React, { useState } from "react";
import { Search, Filter, Eye, Calendar } from "lucide-react";
import "../styles/Orders.css";

interface Order {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: "pending" | "shipped" | "delivered";
  date: string;
  items: number;
}

const Orders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const orders: Order[] = [
    {
      id: "#1234",
      customer: "John Doe",
      email: "john@example.com",
      total: 125.0,
      status: "delivered",
      date: "2024-01-15",
      items: 3,
    },
    {
      id: "#1235",
      customer: "Jane Smith",
      email: "jane@example.com",
      total: 89.5,
      status: "shipped",
      date: "2024-01-14",
      items: 2,
    },
    {
      id: "#1236",
      customer: "Mike Johnson",
      email: "mike@example.com",
      total: 234.75,
      status: "pending",
      date: "2024-01-14",
      items: 5,
    },
    {
      id: "#1237",
      customer: "Sarah Wilson",
      email: "sarah@example.com",
      total: 156.25,
      status: "delivered",
      date: "2024-01-13",
      items: 4,
    },
    {
      id: "#1238",
      customer: "Tom Brown",
      email: "tom@example.com",
      total: 78.9,
      status: "shipped",
      date: "2024-01-13",
      items: 1,
    },
    {
      id: "#1239",
      customer: "Lisa Davis",
      email: "lisa@example.com",
      total: 312.45,
      status: "pending",
      date: "2024-01-12",
      items: 7,
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewOrder = (orderId: string) => {
    console.log("View order:", orderId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Orders</h1>
        <p className="text-muted-foreground">
          Track and manage customer orders
        </p>
      </div>

      {/* Filters */}
      <div className="admin-card p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-input pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="admin-input"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
          <button className="admin-button-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-muted/20">
                  <td className="font-medium text-primary">{order.id}</td>
                  <td>
                    <div>
                      <div className="font-medium text-foreground">
                        {order.customer}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {order.email}
                      </div>
                    </div>
                  </td>
                  <td className="text-muted-foreground">{order.items} items</td>
                  <td className="font-medium">${order.total.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge status-${order.status}`}>
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                  </td>
                  <td className="text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {order.date}
                    </div>
                  </td>
                  <td>
                    <button
                      onClick={() => handleViewOrder(order.id)}
                      className="p-2 hover:bg-muted rounded-md transition-colors"
                      title="View order details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="admin-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Pending Orders
          </h3>
          <p className="text-3xl font-bold text-warning">
            {orders.filter((o) => o.status === "pending").length}
          </p>
        </div>
        <div className="admin-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Shipped Orders
          </h3>
          <p className="text-3xl font-bold text-info">
            {orders.filter((o) => o.status === "shipped").length}
          </p>
        </div>
        <div className="admin-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Delivered Orders
          </h3>
          <p className="text-3xl font-bold text-success">
            {orders.filter((o) => o.status === "delivered").length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Orders;
