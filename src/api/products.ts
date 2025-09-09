import { ICount, OrderStatus } from "../models";
import {
  ICategories,
  IProducts,
  ProductForm,
} from "../models/api/Products.model";
import { OrderType } from "../models/enums/OrderType.enum";
import API from "./axios";

const BASE_URL = `http://127.0.0.1:4000`;

export const getCategories = async () => {
  const RESPONSE = await API.get(`${BASE_URL}/categories`);
  return RESPONSE.data.data as ICategories[];
};

export const getProducts = async () => {
  const RESPONSE = await API.get(`${BASE_URL}/products`);
  return RESPONSE.data.data as IProducts[];
};

export const createProduct = async (productData: ProductForm) => {
  const formData = new FormData();

  // Append text fields
  formData.append("name", productData.name);
  formData.append("price", productData.price.toString());
  formData.append("stock", productData.stock.toString());
  formData.append("category_id", productData.category_id); // backend expects `category_id`
  formData.append("description", productData.description);
  formData.append("gender", productData.gender.toString());
  formData.append("material", productData.material.toString());

  // Append sizes (convert to string if backend expects stringified array)
  if (Array.isArray(productData.size)) {
    productData.size.forEach((size: string) => {
      formData.append("size[]", size); // or just 'sizes' if backend expects stringified
    });
  }

  // Append images
  if (productData.images && productData.images.length) {
    for (let i = 0; i < productData.images.length; i++) {
      formData.append("images", productData.images[i]);
    }
  }

  try {
    const response = await API.post("/products", formData, {
      headers: {
        "Content-Type": "multipart/form-data;",
      },
    });
    return response.data;
  } catch (err) {
    console.error("❌ Product creation failed:", err);
    alert("Failed to create a product..");
  }
};

export const deleteProduct = async (id: string) => {
  try {
    const response = await API.put(`/products/${id}/delete`);
    return response.data;
  } catch (err) {
    console.error("❌ Product creation failed:", err);
    alert("Failed to create a product..");
  }
};
