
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
      console.error("Error:", error);
      setMessage("Failed to add product. Please check the backend.");
    }
  };

  return (
    <div
  className="admin-form-container"
  style={{
    backgroundColor: "lightblue",
    border: "4px solid red",
    padding: "30px",
    color: "black"
  }}
></div>
  );
}

export default AdminAddProduct;
