import React, { useState } from "react";

function AdminAddProduct() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: product.name,
          description: product.description,
          price: Number(product.price),
          stockQuantity: Number(product.stockQuantity)
        })
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      alert("Product added successfully!");

      setProduct({
        name: "",
        description: "",
        price: "",
        stockQuantity: ""
      });

    } catch (error) {
      alert("Error adding product. Check whether backend is running.");
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Enter product description"
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Enter price"
          min="0"
          required
        />

        <label>Stock Quantity</label>
        <input
          type="number"
          name="stockQuantity"
          value={product.stockQuantity}
          onChange={handleChange}
          placeholder="Enter stock quantity"
          min="0"
          required
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    padding: "25px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontFamily: "Arial"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  }
};

export default AdminAddProduct;