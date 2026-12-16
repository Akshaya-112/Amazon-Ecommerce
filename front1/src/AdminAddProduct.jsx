
import "./AdminAddProduct.css";
import { useState } from "react";

function AdminAddProduct({ onProductAdded }) {
  const initialProduct = {
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: "",
    category: ""
  };

  const [product, setProduct] = useState(initialProduct);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("/product-service/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: product.name,
          description: product.description,
          price: Number(product.price),
          stockQuantity: Number(product.stockQuantity),
          imageUrl: product.imageUrl,
          category: product.category
        })
      });

      if (!response.ok) {
        throw new Error("Unable to add product");
      }

      const savedProduct = await response.json();

      setMessage("Product added successfully!");
      setProduct({ ...initialProduct });

      if (onProductAdded) {
        onProductAdded(savedProduct);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Failed to add product. Please check the backend.");
    }
  };

  return (
    <div className="admin-form-container">
      <h2>Admin - Add Product</h2>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter product name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label>Product Description</label>
        <textarea
          name="description"
          placeholder="Enter product description"
          value={product.description}
          onChange={handleChange}
          required
        />

        <label>Product Category</label>
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
          <option value="Books">Books</option>
        </select>

        <label>Product Price (₹)</label>
        <input
          type="number"
          name="price"
          placeholder="Enter product price"
          value={product.price}
          onChange={handleChange}
          min="0"
          step="0.01"
          required
        />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stockQuantity"
          placeholder="Enter stock quantity"
          value={product.stockQuantity}
          onChange={handleChange}
          min="0"
          required
        />

        <label>Product Image URL</label>
        <input
          type="url"
          name="imageUrl"
          placeholder="Paste product image URL"
          value={product.imageUrl}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Product</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AdminAddProduct;
