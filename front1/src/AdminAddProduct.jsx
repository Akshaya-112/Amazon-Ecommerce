
import { useState } from "react";

function AdminAddProduct({ onProductAdded }) {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    imageUrl: ""
  });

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
          imageUrl: product.imageUrl
        })
      });

      if (!response.ok) {
        throw new Error("Unable to add product");
      }

      const savedProduct = await response.json();

      setMessage("Product added successfully!");

      setProduct({
        name: "",
        description: "",
        price: "",
        stockQuantity: "",
        imageUrl: ""
      });

      if (onProductAdded) {
        onProductAdded(savedProduct);
      }
    } catch (error) {
      console.error(error);
      setMessage("Failed to add product. Please check the backend.");
    }
  };

  return (
    <div style={{ padding: "25px", maxWidth: "500px" }}>
      <h2>Admin - Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Product Name"
          value={product.name} onChange={handleChange} required />

        <br /><br />

        <textarea name="description" placeholder="Product Description"
          value={product.description} onChange={handleChange} required />

        <br /><br />

        <input type="number" name="price" placeholder="Product Price"
          value={product.price} onChange={handleChange}
          min="0" step="0.01" required />

        <br /><br />

        <input type="number" name="stockQuantity" placeholder="Stock Quantity"
          value={product.stockQuantity} onChange={handleChange}
          min="0" required />

        <br /><br />

        <input type="url" name="imageUrl" placeholder="Product Image URL"
          value={product.imageUrl} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Product</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AdminAddProduct;
