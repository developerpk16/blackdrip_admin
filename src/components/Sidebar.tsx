import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Package2,
  Percent,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import "../styles/Sidebar.css";
import { getUser } from "../api/auth";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const navigationItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/products", icon: Package, label: "Products" },
    { path: "/orders", icon: ShoppingCart, label: "Orders" },
    { path: "/inventory", icon: Package2, label: "Inventory" },
    // { path: '/coupons', icon: Percent, label: 'Coupons' },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && <div className="sidebar-overlay" onClick={onToggle} />}

      {/* Sidebar */}
      <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className={`sidebar-logo ${collapsed ? "collapsed" : ""}`}>
            <Package className="sidebar-logo-icon" />
            {!collapsed && (
              <span className="sidebar-logo-text">Admin Panel</span>
            )}
          </div>
          <button onClick={onToggle} className="sidebar-close-btn">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`sidebar-nav-item ${isActive ? "active" : ""} ${
                  collapsed ? "collapsed" : ""
                }`}
                onClick={() => window.innerWidth < 1024 && onToggle()}
              >
                <Icon
                  className={`sidebar-nav-icon ${collapsed ? "" : "has-text"}`}
                  size={20}
                />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="sidebar-logout">
          <button
            onClick={handleLogout}
            className={`sidebar-logout-btn ${collapsed ? "collapsed" : ""}`}
          >
            <LogOut
              className={`sidebar-nav-icon ${collapsed ? "" : "has-text"}`}
              size={20}
            />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
