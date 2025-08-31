import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import '../styles/Products.css';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const products: Product[] = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, stock: 45, category: 'Electronics', image: '/api/placeholder/50/50' },
    { id: 2, name: 'Smart Watch', price: 199.99, stock: 23, category: 'Electronics', image: '/api/placeholder/50/50' },
    { id: 3, name: 'Coffee Mug', price: 12.99, stock: 156, category: 'Home & Garden', image: '/api/placeholder/50/50' },
    { id: 4, name: 'Running Shoes', price: 79.99, stock: 8, category: 'Sports', image: '/api/placeholder/50/50' },
    { id: 5, name: 'Laptop Stand', price: 34.99, stock: 67, category: 'Office', image: '/api/placeholder/50/50' },
    { id: 6, name: 'Bluetooth Speaker', price: 49.99, stock: 89, category: 'Electronics', image: '/api/placeholder/50/50' },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (id: number) => {
    console.log('Edit product:', id);
  };

  const handleDelete = (id: number) => {
    console.log('Delete product:', id);
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <div>
          <h1 className="products-title">Products</h1>
          <p className="products-subtitle">Manage your product inventory</p>
        </div>
        <button className="products-add-btn">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      <div className="products-card">
        <div className="products-table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="products-name-cell">
                      <div className="products-placeholder-image">{product.name.charAt(0)}</div>
                      <span className="products-name">{product.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="products-category">{product.category}</span>
                  </td>
                  <td className="products-price">${product.price}</td>
                  <td>
                    <span className={`products-stock ${product.stock < 10 ? 'low' : product.stock < 50 ? 'medium' : 'high'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td>
                    <div className="products-actions">
                      <button onClick={() => handleEdit(product.id)} className="products-edit-btn">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="products-delete-btn">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;