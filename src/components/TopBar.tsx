import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/TopBar.css';

interface TopBarProps {
  onToggleSidebar: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onToggleSidebar }) => {
  const { user } = useAuth();

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button
          onClick={onToggleSidebar}
          className="topbar-menu-btn"
        >
          <Menu size={20} />
        </button>
        <h1 className="topbar-title">Admin Dashboard</h1>
      </div>

      <div className="topbar-right">
        <button className="topbar-notification-btn">
          <Bell size={20} />
          <span className="topbar-notification-badge">
            3
          </span>
        </button>
        
        <div className="topbar-user">
          <div className="topbar-user-info">
            <p className="topbar-user-email">{user?.email}</p>
            <p className="topbar-user-role">Administrator</p>
          </div>
          <div className="topbar-user-avatar">
            <User size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;