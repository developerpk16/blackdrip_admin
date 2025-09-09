import React, { useEffect, useState } from "react";
import { User, Store, CreditCard, Bell, Shield, Save } from "lucide-react";
import "../styles/Settings.css";
import { getUser } from "../api";
import { IUser } from "../models";

const Settings: React.FC = () => {
  useEffect(() => {
    getUserFromAPI();
  }, []);

  const [adminProfile, setAdminProfile] = useState<IUser>({} as IUser);

  const getUserFromAPI = async () => {
    const USER = (await getUser()) as IUser;
    if (USER) {
      setAdminProfile(USER);
    }
  };

  const [activeTab, setActiveTab] = useState("profile");

  const [storeSettings, setStoreSettings] = useState({
    storeName: "My eCommerce Store",
    storeDescription: "Quality products at great prices",
    currency: "USD",
    timezone: "UTC-5",
    address: "123 Main St, City, State 12345",
    phone: "+1 (555) 987-6543",
    email: "store@example.com",
  });

  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    paypalEnabled: true,
    taxRate: 8.5,
    shippingCost: 9.99,
    freeShippingThreshold: 75,
  });

  const tabs = [
    { id: "profile", label: "Admin Profile", icon: User },
    { id: "store", label: "Store Info", icon: Store },
    { id: "payment", label: "Payment & Tax", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  const handleSave = () => {
    console.log("Settings saved");
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">
          Manage your store and account settings
        </p>
      </div>

      <div className="settings-grid">
        {/* Sidebar */}
        <div className="settings-sidebar">
          <div className="settings-nav">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`settings-nav-btn ${
                    activeTab === tab.id ? "active" : ""
                  }`}
                >
                  <Icon className="settings-nav-icon" />
                  <span className="settings-nav-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="settings-content">
          <div className="settings-section">
            {activeTab === "profile" && (
              <div className="settings-section-content">
                <h3 className="settings-section-title">Admin Profile</h3>
                <div className="settings-form-grid">
                  <div className="settings-form-group">
                    <label className="settings-label">Full Name</label>
                    <input
                      type="text"
                      value={adminProfile.first_name}
                      onChange={(e) =>
                        setAdminProfile({
                          ...adminProfile,
                          first_name: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">Last Name</label>
                    <input
                      type="text"
                      value={adminProfile.last_name}
                      onChange={(e) =>
                        setAdminProfile({
                          ...adminProfile,
                          last_name: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">Email</label>
                    <input
                      type="email"
                      value={adminProfile.email}
                      onChange={(e) =>
                        setAdminProfile({
                          ...adminProfile,
                          email: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">Phone</label>
                    <input
                      type="tel"
                      value={adminProfile.mobile_number}
                      onChange={(e) =>
                        setAdminProfile({
                          ...adminProfile,
                          mobile_number: Number(e.target.value)})
                      }
                      className="settings-input"
                    />
                  </div>

                </div>
              </div>
            )}

            {activeTab === "store" && (
              <div className="settings-section-content">
                <h3 className="settings-section-title">Store Information</h3>
                <div className="settings-form-grid">
                  <div className="settings-form-group full-width">
                    <label className="settings-label">Store Name</label>
                    <input
                      type="text"
                      value={storeSettings.storeName}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          storeName: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group full-width">
                    <label className="settings-label">Description</label>
                    <textarea
                      value={storeSettings.storeDescription}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          storeDescription: e.target.value,
                        })
                      }
                      className="settings-textarea"
                    />
                  </div>
                  <div className="settings-form-group full-width">
                    <label className="settings-label">Address</label>
                    <input
                      type="text"
                      value={storeSettings.address}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          address: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">Phone</label>
                    <input
                      type="tel"
                      value={storeSettings.phone}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          phone: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">Email</label>
                    <input
                      type="email"
                      value={storeSettings.email}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          email: e.target.value,
                        })
                      }
                      className="settings-input"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "payment" && (
              <div className="settings-section-content">
                <h3 className="settings-section-title">
                  Payment & Tax Settings
                </h3>
                <div>
                  <h4 className="settings-section-description">
                    Payment Methods
                  </h4>
                  <div>
                    <div className="settings-toggle">
                      <div className="settings-toggle-info">
                        <h3>Enable Payments</h3>
                      </div>
                      <div
                        className={`settings-switch ${
                          paymentSettings.paypalEnabled ? "active" : ""
                        }`}
                        onClick={() =>
                          setPaymentSettings({
                            ...paymentSettings,
                            paypalEnabled: !paymentSettings.paypalEnabled,
                          })
                        }
                      >
                        <div className="settings-switch-thumb"></div>
                      </div>
                    </div>
                  </div>
                  <div className="settings-form-grid">
                    <div className="settings-form-group">
                      <label className="settings-label">Tax Rate (%)</label>
                      <input
                        type="number"
                        value={paymentSettings.taxRate}
                        onChange={(e) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            taxRate: Number(e.target.value),
                          })
                        }
                        className="settings-input"
                        step="0.1"
                      />
                    </div>
                    <div className="settings-form-group">
                      <label className="settings-label">
                        Shipping Cost (₹)
                      </label>
                      <input
                        type="number"
                        value={paymentSettings.shippingCost}
                        onChange={(e) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            shippingCost: Number(e.target.value),
                          })
                        }
                        className="settings-input"
                        step="0.01"
                      />
                    </div>
                    <div className="settings-form-group">
                      <label className="settings-label">
                        Free Shipping Threshold ($)
                      </label>
                      <input
                        type="number"
                        value={paymentSettings.freeShippingThreshold}
                        onChange={(e) =>
                          setPaymentSettings({
                            ...paymentSettings,
                            freeShippingThreshold: Number(e.target.value),
                          })
                        }
                        className="settings-input"
                        step="0.01"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="settings-section-content">
                <h3 className="settings-section-title">
                  Notification Preferences
                </h3>
                <div>
                  <div className="settings-toggle">
                    <div className="settings-toggle-info">
                      <h3>Order Notifications</h3>
                      <p className="settings-toggle-description">
                        Receive alerts for new orders
                      </p>
                    </div>
                    <div className="settings-switch active">
                      <div className="settings-switch-thumb"></div>
                    </div>
                  </div>
                  <div className="settings-toggle">
                    <div className="settings-toggle-info">
                      <h3>Low Stock Alerts</h3>
                      <p className="settings-toggle-description">
                        Get notified when inventory is low
                      </p>
                    </div>
                    <div className="settings-switch active">
                      <div className="settings-switch-thumb"></div>
                    </div>
                  </div>
                  <div className="settings-toggle">
                    <div className="settings-toggle-info">
                      <h3>Customer Messages</h3>
                      <p className="settings-toggle-description">
                        Receive customer support messages
                      </p>
                    </div>
                    <div className="settings-switch">
                      <div className="settings-switch-thumb"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="settings-section-content">
                <h3 className="settings-section-title">Security Settings</h3>
                <div>
                  <div className="settings-form-group">
                    <label className="settings-label">Current Password</label>
                    <input
                      type="password"
                      className="settings-input"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">New Password</label>
                    <input
                      type="password"
                      className="settings-input"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="settings-form-group">
                    <label className="settings-label">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="settings-input"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button className="settings-save-btn">Update Password</button>
                </div>
              </div>
            )}

            <div className="settings-actions">
              <button onClick={handleSave} className="settings-save-btn">
                <Save className="settings-nav-icon" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
