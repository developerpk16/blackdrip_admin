import React, { useState } from 'react';
import { Plus, Edit, Trash2, Copy, Calendar, Percent } from 'lucide-react';
import '../styles/Coupons.css';

interface Coupon {
  id: number;
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  usageLimit: number;
  usageCount: number;
  expiryDate: string;
  status: 'active' | 'expired' | 'disabled';
}

const Coupons: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    description: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: 0,
    minOrder: 0,
    usageLimit: 100,
    expiryDate: ''
  });

  const coupons: Coupon[] = [
    { id: 1, code: 'WELCOME10', description: 'Welcome discount for new customers', type: 'percentage', value: 10, minOrder: 50, usageLimit: 1000, usageCount: 234, expiryDate: '2024-12-31', status: 'active' },
    { id: 2, code: 'SAVE20', description: '20% off on orders above $100', type: 'percentage', value: 20, minOrder: 100, usageLimit: 500, usageCount: 156, expiryDate: '2024-06-30', status: 'active' },
    { id: 3, code: 'FLAT15', description: '$15 off on any order', type: 'fixed', value: 15, minOrder: 75, usageLimit: 250, usageCount: 89, expiryDate: '2024-03-31', status: 'active' },
    { id: 4, code: 'SUMMER25', description: 'Summer sale 25% discount', type: 'percentage', value: 25, minOrder: 200, usageLimit: 100, usageCount: 100, expiryDate: '2024-01-31', status: 'expired' },
    { id: 5, code: 'NEWUSER', description: 'First-time buyer discount', type: 'fixed', value: 10, minOrder: 30, usageLimit: 500, usageCount: 45, expiryDate: '2024-12-31', status: 'disabled' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Create coupon:', newCoupon);
    setShowAddForm(false);
    setNewCoupon({
      code: '',
      description: '',
      type: 'percentage',
      value: 0,
      minOrder: 0,
      usageLimit: 100,
      expiryDate: ''
    });
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    console.log('Copied code:', code);
  };

  const handleEdit = (id: number) => {
    console.log('Edit coupon:', id);
  };

  const handleDelete = (id: number) => {
    console.log('Delete coupon:', id);
  };

  return (
    <div className="coupons-container">
      <div className="coupons-header">
        <div className="coupons-header-content">
          <h1 className="coupons-title">Coupons</h1>
          <p className="coupons-subtitle">Create and manage promotional codes</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="coupons-add-btn"
        >
          <Plus className="coupons-icon" />
          Add Coupon
        </button>
      </div>

      {/* Add Coupon Form */}
      {showAddForm && (
        <div className="coupon-form-container">
          <h3 className="coupon-form-title">Create New Coupon</h3>
          <form onSubmit={handleSubmit} className="coupon-form-grid">
            <div className="coupon-field">
              <label className="coupon-label">Coupon Code</label>
              <input
                type="text"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})}
                className="coupon-input"
                placeholder="SAVE10"
                required
              />
            </div>
            <div className="coupon-field">
              <label className="coupon-label">Description</label>
              <input
                type="text"
                value={newCoupon.description}
                onChange={(e) => setNewCoupon({...newCoupon, description: e.target.value})}
                className="coupon-input"
                placeholder="Discount description"
                required
              />
            </div>
            <div className="coupon-field">
              <label className="coupon-label">Discount Type</label>
              <select
                value={newCoupon.type}
                onChange={(e) => setNewCoupon({...newCoupon, type: e.target.value as 'percentage' | 'fixed'})}
                className="coupon-input"
              >
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <div className="coupon-field">
              <label className="coupon-label">
                {newCoupon.type === 'percentage' ? 'Percentage (%)' : 'Amount ($)'}
              </label>
              <input
                type="number"
                value={newCoupon.value}
                onChange={(e) => setNewCoupon({...newCoupon, value: Number(e.target.value)})}
                className="coupon-input"
                min="0"
                max={newCoupon.type === 'percentage' ? "100" : undefined}
                required
              />
            </div>
            <div className="coupon-field">
              <label className="coupon-label">Minimum Order ($)</label>
              <input
                type="number"
                value={newCoupon.minOrder}
                onChange={(e) => setNewCoupon({...newCoupon, minOrder: Number(e.target.value)})}
                className="coupon-input"
                min="0"
              />
            </div>
            <div className="coupon-field">
              <label className="coupon-label">Usage Limit</label>
              <input
                type="number"
                value={newCoupon.usageLimit}
                onChange={(e) => setNewCoupon({...newCoupon, usageLimit: Number(e.target.value)})}
                className="coupon-input"
                min="1"
                required
              />
            </div>
            <div className="coupon-field">
              <label className="coupon-label">Expiry Date</label>
              <input
                type="date"
                value={newCoupon.expiryDate}
                onChange={(e) => setNewCoupon({...newCoupon, expiryDate: e.target.value})}
                className="coupon-input"
                required
              />
            </div>
            <div className="coupon-form-actions">
              <button type="submit" className="coupon-save-btn">
                Create Coupon
              </button>
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className="coupon-cancel-btn"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Coupons Grid */}
      <div className="coupons-grid">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="coupon-card">
            <div className="coupon-card-header">
              <div className="coupon-info">
                <div className="coupon-icon-wrapper">
                  <Percent className="coupon-icon-small" />
                </div>
                <div>
                  <h3 className="coupon-code">{coupon.code}</h3>
                  <p className="coupon-description">{coupon.description}</p>
                </div>
              </div>
              <span className={`coupon-status ${
                coupon.status === 'active' ? 'coupon-status-active' : 
                coupon.status === 'expired' ? 'coupon-status-expired' : 
                'coupon-status-disabled'
              }`}>
                {coupon.status.charAt(0).toUpperCase() + coupon.status.slice(1)}
              </span>
            </div>

            <div className="coupon-details">
              <div className="coupon-detail-item">
                <p className="coupon-detail-label">Discount</p>
                <p className="coupon-detail-value">
                  {coupon.type === 'percentage' ? `${coupon.value}%` : `$${coupon.value}`}
                </p>
              </div>
              <div className="coupon-detail-item">
                <p className="coupon-detail-label">Min. Order</p>
                <p className="coupon-detail-value">${coupon.minOrder}</p>
              </div>
              <div className="coupon-detail-item">
                <p className="coupon-detail-label">Usage</p>
                <p className="coupon-detail-value">
                  {coupon.usageCount} / {coupon.usageLimit}
                </p>
              </div>
              <div className="coupon-detail-item">
                <p className="coupon-detail-label">Expires</p>
                <div className="coupon-expiry">
                  <Calendar className="coupon-calendar-icon" />
                  <p className="coupon-expiry-date">{coupon.expiryDate}</p>
                </div>
              </div>
            </div>

            <div className="coupon-actions">
              <button
                onClick={() => handleCopy(coupon.code)}
                className="coupon-copy-btn"
              >
                <Copy className="coupon-action-icon" />
                Copy Code
              </button>
              <div className="coupon-action-buttons">
                <button
                  onClick={() => handleEdit(coupon.id)}
                  className="coupon-edit-btn"
                  title="Edit coupon"
                >
                  <Edit className="coupon-action-icon" />
                </button>
                <button
                  onClick={() => handleDelete(coupon.id)}
                  className="coupon-delete-btn"
                  title="Delete coupon"
                >
                  <Trash2 className="coupon-action-icon" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coupons;