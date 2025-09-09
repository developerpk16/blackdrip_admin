import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import "../styles/Products.css";
import { useNavigate } from "react-router-dom";
import { deleteProduct, getProducts } from "../api";
import { IProducts } from "../models";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}

const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState<IProducts[]>([] as IProducts[]);

  const navigate = useNavigate();
  useEffect(() => {
    getProductList();
  }, []);

  const getProductList = async () => {
    try {
      const PRODUCTS = await getProducts();
      setProducts(PRODUCTS);
    } catch (error: any) {
      console.error("Failed to fetch order count :", error.message);
      setProducts([]);
    }
  };
  const filteredProducts = Array.isArray(products)
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category?.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      )
    : [];

  const handleEdit = (id: string) => {
    navigate(`/products/edit/${id}`);
  };

  const handleDelete = async (id: string) => {
    console.log("Delete product:", id);
    await deleteProduct(id).then(async()=>{
      await getProductList();
    })
  };

  const handleAddProduct = () => {
    navigate("/products/add");
  };

  return (
    <div className="products-container">
      <div className="products-header">
        <div>
          <h1 className="products-title">Products</h1>
          <p className="products-subtitle">Manage your product inventory</p>
        </div>
        <button onClick={handleAddProduct} className="products-add-btn">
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
                      <div className="products-placeholder-image">
                        {product.name.charAt(0)}
                      </div>
                      <span className="products-name">{product.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="products-category">
                      {product.category?.name ?? ""}
                    </span>
                  </td>
                  <td className="products-price">₹{product.price}</td>
                  <td>
                    <span
                      className={`products-stock ${
                        product.stock < 10
                          ? "low"
                          : product.stock < 50
                          ? "medium"
                          : "high"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td>
                    <div className="products-actions">
                      <button
                        onClick={() => handleEdit(product.id)}
                        className="products-edit-btn"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="products-delete-btn"
                      >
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
