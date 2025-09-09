import React from "react";
import { Menu, Bell, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import "../styles/TopBar.css";
import { useNavigate } from "react-router-dom";

interface TopBarProps {
  onToggleSidebar: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onToggleSidebar }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="topbar">
      <div className="topbar-left">
        <button onClick={onToggleSidebar} className="topbar-menu-btn">
          <Menu size={20} />
        </button>
        <h1 className="topbar-title">Admin Dashboard</h1>
      </div>

      <div className="topbar-right">
        <button className="topbar-notification-btn">
          <Bell size={20} />
        </button>

        <div className="topbar-user">
          <div className="topbar-user-info">
            <p className="topbar-user-email">{user?.name}</p>
          </div>
          <div className="topbar-user-avatar">
            <User
              size={16}
              onClick={() => {
                navigate("/settings");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
