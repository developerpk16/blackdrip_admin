import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';
import '../styles/EditProduct.css';

interface ProductForm {
  name: string;
  price: string;
  stock: string;
  category: string;
  description: string;
  images: File[];
  existingImages: string[];
  gender: string;
  sizes: string[];
}

const EditProduct: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [formData, setFormData] = useState<ProductForm>({
    name: '',
    price: '',
    stock: '',
    category: '',
    description: '',
    images: [],
    existingImages: [],
    gender: '',
    sizes: []
  });
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const categories = [
    'Electronics',
    'Home & Garden',
    'Sports',
    'Office',
    'Fashion',
    'Books',
    'Toys & Games'
  ];

  const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

  // Mock data - in real app, fetch from API
  const mockProducts = [
    { 
      id: 1, 
      name: 'Wireless Headphones', 
      price: 99.99, 
      stock: 45, 
      category: 'Electronics', 
      description: 'High-quality wireless headphones with noise cancellation',
      images: ['/api/placeholder/300/300', '/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    { 
      id: 2, 
      name: 'Smart Watch', 
      price: 199.99, 
      stock: 23, 
      category: 'Electronics', 
      description: 'Advanced smartwatch with health monitoring',
      images: ['/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    { 
      id: 3, 
      name: 'Coffee Mug', 
      price: 12.99, 
      stock: 156, 
      category: 'Home & Garden', 
      description: 'Ceramic coffee mug with ergonomic handle',
      images: ['/api/placeholder/300/300', '/api/placeholder/300/300', '/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    { 
      id: 4, 
      name: 'Running Shoes', 
      price: 79.99, 
      stock: 8, 
      category: 'Sports', 
      description: 'Professional running shoes for athletes',
      images: ['/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    { 
      id: 5, 
      name: 'Laptop Stand', 
      price: 34.99, 
      stock: 67, 
      category: 'Office', 
      description: 'Adjustable laptop stand for better ergonomics',
      images: ['/api/placeholder/300/300', '/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    { 
      id: 6, 
      name: 'Bluetooth Speaker', 
      price: 49.99, 
      stock: 89, 
      category: 'Electronics', 
      description: 'Portable bluetooth speaker with excellent sound quality',
      images: ['/api/placeholder/300/300'],
      gender: '',
      sizes: []
    },
    {
      id: 7,
      name: 'Cotton T-Shirt',
      price: 29.99,
      stock: 120,
      category: 'Fashion',
      description: 'Comfortable cotton t-shirt available in multiple sizes',
      images: ['/api/placeholder/300/300'],
      gender: 'Unisex',
      sizes: ['S', 'M', 'L', 'XL']
    },
  ];

  useEffect(() => {
    // In real app, fetch product data from API
    const product = mockProducts.find(p => p.id === parseInt(id || '0'));
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        description: product.description,
        images: [],
        existingImages: product.images || [],
        gender: product.gender || '',
        sizes: product.sizes || []
      });
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSizeChange = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newImages = [...formData.images, ...files];
    setFormData(prev => ({
      ...prev,
      images: newImages
    }));

    // Create preview URLs
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeNewImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    
    setFormData(prev => ({
      ...prev,
      images: newImages
    }));
    setImagePreviews(newPreviews);
  };

  const removeExistingImage = (index: number) => {
    const newExistingImages = formData.existingImages.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      existingImages: newExistingImages
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating product:', { id, ...formData });
    // Here you would typically send the data to your backend
    navigate('/products');
  };

  const handleCancel = () => {
    navigate('/products');
  };

  return (
    <div className="edit-product-container">
      <div className="edit-product-header">
        <button onClick={handleCancel} className="edit-product-back-btn">
          <ArrowLeft size={16} />
          Back to Products
        </button>
        <h1 className="edit-product-title">Edit Product</h1>
        <p className="edit-product-subtitle">Update the product details below</p>
      </div>

      <div className="edit-product-card">
        <form onSubmit={handleSubmit} className="edit-product-form">
          <div className="edit-product-grid">
            <div className="edit-product-field">
              <label className="edit-product-label">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="edit-product-input"
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="edit-product-field">
              <label className="edit-product-label">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="edit-product-select"
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="edit-product-field">
              <label className="edit-product-label">Price *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="edit-product-input"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="edit-product-field">
              <label className="edit-product-label">Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                className="edit-product-input"
                placeholder="0"
                min="0"
                required
              />
            </div>
          </div>

          {/* Fashion-specific fields */}
          {formData.category === 'Fashion' && (
            <div className="edit-product-grid">
              <div className="edit-product-field">
                <label className="edit-product-label">Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="edit-product-select"
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>

              <div className="edit-product-field">
                <label className="edit-product-label">Sizes *</label>
                <div className="edit-product-sizes">
                  {sizes.map((size) => (
                    <label key={size} className="edit-product-size-option">
                      <input
                        type="checkbox"
                        checked={formData.sizes.includes(size)}
                        onChange={() => handleSizeChange(size)}
                        className="edit-product-size-checkbox"
                      />
                      <span className="edit-product-size-label">{size}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="edit-product-field">
            <label className="edit-product-label">Product Images</label>
            
            {/* Existing Images */}
            {formData.existingImages.length > 0 && (
              <div className="edit-product-existing-images">
                <h4 className="edit-product-images-subtitle">Current Images</h4>
                <div className="edit-product-image-previews">
                  {formData.existingImages.map((imageUrl, index) => (
                    <div key={`existing-${index}`} className="edit-product-image-preview">
                      <img src={imageUrl} alt={`Existing ${index + 1}`} />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="edit-product-remove-image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="edit-product-image-upload">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="edit-product-file-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="edit-product-upload-area">
                <Upload size={24} />
                <span>Click to upload new images or drag and drop</span>
                <span className="edit-product-upload-hint">PNG, JPG, GIF up to 10MB each</span>
              </label>
            </div>
            
            {/* New Images */}
            {imagePreviews.length > 0 && (
              <div className="edit-product-new-images">
                <h4 className="edit-product-images-subtitle">New Images</h4>
                <div className="edit-product-image-previews">
                  {imagePreviews.map((preview, index) => (
                    <div key={`new-${index}`} className="edit-product-image-preview">
                      <img src={preview} alt={`New Preview ${index + 1}`} />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="edit-product-remove-image"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="edit-product-field">
            <label className="edit-product-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="edit-product-textarea"
              placeholder="Enter product description"
              rows={4}
            />
          </div>

          <div className="edit-product-actions">
            <button type="button" onClick={handleCancel} className="edit-product-cancel-btn">
              Cancel
            </button>
            <button type="submit" className="edit-product-save-btn">
              <Save size={16} />
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;