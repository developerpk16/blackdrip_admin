import React, { useState } from 'react';
import { Package, AlertTriangle, TrendingDown, Search, Filter } from 'lucide-react';
import '../styles/Inventory.css';

interface InventoryItem {
  id: number;
  name: string;
  sku: string;
  category: string;
  currentStock: number;
  minimumStock: number;
  unitCost: number;
  totalValue: number;
  lastUpdated: string;
}

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');

  const inventoryItems: InventoryItem[] = [
    { id: 1, name: 'Wireless Headphones', sku: 'WH-001', category: 'Electronics', currentStock: 45, minimumStock: 20, unitCost: 50.00, totalValue: 2250.00, lastUpdated: '2024-01-15' },
    { id: 2, name: 'Smart Watch', sku: 'SW-002', category: 'Electronics', currentStock: 23, minimumStock: 15, unitCost: 100.00, totalValue: 2300.00, lastUpdated: '2024-01-14' },
    { id: 3, name: 'Coffee Mug', sku: 'CM-003', category: 'Home & Garden', currentStock: 156, minimumStock: 50, unitCost: 5.00, totalValue: 780.00, lastUpdated: '2024-01-13' },
    { id: 4, name: 'Running Shoes', sku: 'RS-004', category: 'Sports', currentStock: 8, minimumStock: 25, unitCost: 40.00, totalValue: 320.00, lastUpdated: '2024-01-12' },
    { id: 5, name: 'Laptop Stand', sku: 'LS-005', category: 'Office', currentStock: 67, minimumStock: 30, unitCost: 15.00, totalValue: 1005.00, lastUpdated: '2024-01-11' },
    { id: 6, name: 'Bluetooth Speaker', sku: 'BS-006', category: 'Electronics', currentStock: 12, minimumStock: 20, unitCost: 25.00, totalValue: 300.00, lastUpdated: '2024-01-10' },
  ];

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterBy === 'low-stock') {
      matchesFilter = item.currentStock <= item.minimumStock;
    } else if (filterBy === 'out-of-stock') {
      matchesFilter = item.currentStock === 0;
    }
    
    return matchesSearch && matchesFilter;
  });

  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minimumStock && item.currentStock > 0);
  const outOfStockItems = inventoryItems.filter(item => item.currentStock === 0);
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.totalValue, 0);

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <div>
          <h1 className="inventory-title">Inventory</h1>
          <p className="text-muted-foreground">Monitor stock levels and manage inventory</p>
        </div>
        <button className="inventory-update-btn">
          <Package className="h-4 w-4" />
          Update Stock
        </button>
      </div>

      {/* Inventory Stats */}
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="inventory-card">
          <div className="flex items-center gap-3 p-6">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{inventoryItems.length}</p>
              <p className="text-sm text-muted-foreground">Total Products</p>
            </div>
          </div>
        </div>
        <div className="inventory-card">
          <div className="flex items-center gap-3 p-6">
            <div className="bg-warning/10 text-warning p-2 rounded-lg">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{lowStockItems.length}</p>
              <p className="text-sm text-muted-foreground">Low Stock Items</p>
            </div>
          </div>
        </div>
        <div className="inventory-card">
          <div className="flex items-center gap-3 p-6">
            <div className="bg-destructive/10 text-destructive p-2 rounded-lg">
              <TrendingDown className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{outOfStockItems.length}</p>
              <p className="text-sm text-muted-foreground">Out of Stock</p>
            </div>
          </div>
        </div>
        <div className="inventory-card">
          <div className="flex items-center gap-3 p-6">
            <div className="bg-success/10 text-success p-2 rounded-lg">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">${totalValue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Value</p>
            </div>
          </div>
        </div>
      </div> */}

      {/* Search and Filters */}
      <div className="inventory-card">
        <div className="flex flex-col sm:flex-row gap-4 p-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-input pl-10"
            />
          </div>
          <select 
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="admin-input"
          >
            <option value="all">All Items</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
          <button className="admin-button-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="inventory-card">
        <div className="overflow-x-auto">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Min. Stock</th>
                <th>Unit Cost</th>
                <th>Total Value</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => {
                const isLowStock = item.currentStock <= item.minimumStock && item.currentStock > 0;
                const isOutOfStock = item.currentStock === 0;
                
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="inventory-product">{item.name}</div>
                    </td>
                    <td>
                      <div className="inventory-sku">{item.sku}</div>
                    </td>
                    <td>
                      <span className="inventory-location">
                        {item.category}
                      </span>
                    </td>
                    <td>
                      <span className={`inventory-stock ${isOutOfStock ? 'critical' : isLowStock ? 'low' : 'good'}`}>
                        {item.currentStock}
                      </span>
                    </td>
                    <td className="inventory-location">{item.minimumStock}</td>
                    <td className="inventory-product">${item.unitCost.toFixed(2)}</td>
                    <td className="inventory-product">${item.totalValue.toFixed(2)}</td>
                    <td>
                      <div className="inventory-actions">
                        <button className="inventory-restock-btn">
                          Restock
                        </button>
                        <button className="inventory-adjust-btn">
                          Adjust
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div className="inventory-alerts">
          <div className="inventory-alerts-title">
            <AlertTriangle className="h-5 w-5" />
            Low Stock Alert
          </div>
          <p className="inventory-alerts-text">
            {lowStockItems.length} items are running low on stock and need restocking.
          </p>
        </div>
      )}
    </div>
  );
};

export default Inventory;