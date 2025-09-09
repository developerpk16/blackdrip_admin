import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Upload, X } from "lucide-react";
import "../styles/AddProduct.css";
import { Gender } from "../models";
import { ICategories, ProductForm } from "../models/api/Products.model";
import { createProduct, getCategories } from "../api";

const AddProduct: React.FC = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState<ICategories[]>(
    [] as ICategories[]
  );

  useEffect(() => {
    getCategoriesList();
  }, []);

  const getCategoriesList = async () => {
    try {
      const CATEGORIES = await getCategories();
      setCategories(CATEGORIES);
    } catch (error: any) {
      console.error("Failed to fetch order count :", error.message);
      setCategories([]);
    }
  };

  const [formData, setFormData] = useState<ProductForm>({
    name: "",
    price: 0,
    stock: 0,
    category_id: "",
    description: "",
    material: 0,
    images: [],
    gender: 0,
    size: [],
  });

  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSizeChange = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      size: prev.size.includes(size)
        ? prev.size.filter((s) => s !== size)
        : [...prev.size, size],
    }));
  };

  const handleGenderChange = (gender: number) => {
    setFormData((prev) => ({
      ...prev,
      gender: gender,
    }));
  };

  const handleStock = (stock: number) => {
    setFormData((prev) => ({
      ...prev,
      stock: stock,
    }));
  };

  const handlePriceChange = (price: number) => {
    setFormData((prev) => ({
      ...prev,
      price: price,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newImages = [...formData.images, ...files];
    setFormData((prev) => ({
      ...prev,
      images: newImages,
    }));

    // Create preview URLs
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);

    setFormData((prev) => ({
      ...prev,
      images: newImages,
    }));
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProduct(formData).then(() => {
      alert("Created Successfully");
      navigate("/products");
    });
    // Here you would typically send the data to your backend
    // navigate("/products");
  };

  const handleCancel = () => {
    navigate("/products");
  };

  return (
    <div className="add-product-container">
      <div className="add-product-header">
        <button onClick={handleCancel} className="add-product-back-btn">
          <ArrowLeft size={16} />
          Back to Products
        </button>
        <h1 className="add-product-title">Add New Product</h1>
        <p className="add-product-subtitle">
          Fill in the product details below
        </p>
      </div>

      <div className="add-product-card">
        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="add-product-grid">
            <div className="add-product-field">
              <label className="add-product-label">Product Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="add-product-input"
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="add-product-field">
              <label className="add-product-label">Category *</label>
              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleInputChange}
                className="add-product-select"
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="add-product-field">
              <label className="add-product-label">Price *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={(e) => {
                  handlePriceChange(Number(e.target.value));
                }}
                className="add-product-input"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="add-product-field">
              <label className="add-product-label">Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={(e) => handleStock(Number(e.target.value))}
                className="add-product-input"
                placeholder="0"
                min="0"
                required
              />
            </div>
          </div>

          {/* Fashion-specific fields */}

          <div className="add-product-grid">
            <div className="add-product-field">
              <label className="add-product-label">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={(e) => handleGenderChange(Number(e.target.value))}
                className="add-product-select"
                required
              >
                <option value={Gender.NONE}>Select gender</option>
                <option value={Gender.MEN}>Men</option>
                <option value={Gender.WOMEN}>Women</option>
                <option value={Gender.UNISEX}>Unisex</option>
              </select>
            </div>

            <div className="add-product-field">
              <label className="add-product-label">Sizes *</label>
              <div className="add-product-sizes">
                {sizes.map((size) => (
                  <label key={size} className="add-product-size-option">
                    <input
                      type="checkbox"
                      checked={formData.size.includes(size)}
                      onChange={() => handleSizeChange(size)}
                      className="add-product-size-checkbox"
                    />
                    <span className="add-product-size-label">{size}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="add-product-field">
            <label className="add-product-label">Product Images</label>
            <div className="add-product-image-upload">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="add-product-file-input"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="add-product-upload-area">
                <Upload size={24} />
                <span>Click to upload images or drag and drop</span>
                <span className="add-product-upload-hint">
                  PNG, JPG, GIF up to 10MB each
                </span>
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="add-product-image-previews">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="add-product-image-preview">
                    <img src={preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="add-product-remove-image"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="add-product-field">
            <label className="add-product-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="add-product-textarea"
              placeholder="Enter product description"
              rows={4}
            />
          </div>

          <div className="add-product-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="add-product-cancel-btn"
            >
              Cancel
            </button>
            <button type="submit" className="add-product-save-btn">
              <Save size={16} />
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
