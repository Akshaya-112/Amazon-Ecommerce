
import { useState, useEffect } from "react";
import AdminAddProduct from "./AdminAddProduct";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await fetch("/product-service/products");

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();
      setProducts(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load products. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add product
  const addProduct = (newProduct) => {
    setProducts((previous) => [...previous, newProduct]);
  };

  // Delete product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const response = await fetch(`/product-service/products/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setProducts((previous) => previous.filter((p) => p.id !== id));
      alert("Product deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete product.");
    }
  };

  // Update product
  const updateProduct = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `/product-service/products/${editingProduct.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...editingProduct,
            price: Number(editingProduct.price),
            stockQuantity: Number(editingProduct.stockQuantity)
          })
        }
      );

      if (!response.ok) {
        throw new Error("Update failed");
      }

      const updatedProduct = await response.json();

      setProducts((previous) =>
        previous.map((p) =>
          p.id === updatedProduct.id ? updatedProduct : p
        )
      );

      setEditingProduct(null);
      alert("Product updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update product.");
    }
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  // Stock summary
  const lowStock = products.filter(
    (p) => p.stockQuantity > 0 && p.stockQuantity <= 10
  ).length;

  const outOfStock = products.filter(
    (p) => p.stockQuantity === 0
  ).length;

  return (
    <div className="admin-content">

      {/* Page Heading */}
      <div className="admin-section-heading">
        <div>
          <h2>Products & Inventory</h2>
          <p>Add, edit, delete and manage your products.</p>
        </div>

        <span className="product-count">
          Total Products: {products.length}
        </span>
      </div>

      {/* Stock Summary */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap"
        }}
      >
        <div style={{
          background: "#fff3cd",
          padding: "15px 20px",
          borderRadius: "8px"
        }}>
          <strong>Low Stock</strong>
          <h2 style={{ color: "#d97706" }}>{lowStock}</h2>
          <span>Products with 1–10 units</span>
        </div>

        <div style={{
          background: "#f8d7da",
          padding: "15px 20px",
          borderRadius: "8px"
        }}>
          <strong>Out of Stock</strong>
          <h2 style={{ color: "#dc2626" }}>{outOfStock}</h2>
          <span>Products with zero units</span>
        </div>
      </div>

      {/* Add Product */}
      <AdminAddProduct onProductAdded={addProduct} />

      {/* Edit Product Form */}
      {editingProduct && (
        <div className="admin-form-container">
          <h2>Edit Product</h2>

          <form onSubmit={updateProduct}>
            <label>Product Name</label>
            <input
              type="text"
              value={editingProduct.name}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  name: e.target.value
                })
              }
              required
            />

            <label>Description</label>
            <textarea
              value={editingProduct.description}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  description: e.target.value
                })
              }
              required
            />

            <label>Price</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={editingProduct.price}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: e.target.value
                })
              }
              required
            />

            <label>Stock Quantity</label>
            <input
              type="number"
              min="0"
              step="1"
              value={editingProduct.stockQuantity}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  stockQuantity: e.target.value
                })
              }
              required
            />

            <label>Product Image URL</label>
            <input
              type="url"
              value={editingProduct.imageUrl || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  imageUrl: e.target.value
                })
              }
              required
            />

            <button type="submit">Update Product</button>

            <button
              type="button"
              onClick={() => setEditingProduct(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className="admin-product-list">
        <div className="product-list-heading">
          <h2>All Products</h2>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading products...</p>}
        {error && <p className="admin-error">{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

        <div className="products-container">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "contain"
                    }}
                  />
                ) : (
                  <span>📦</span>
                )}
              </div>

              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <h3>₹{product.price}</h3>

              <p>
                Available Stock: <strong>{product.stockQuantity}</strong>
              </p>

              {product.stockQuantity === 0 ? (
                <p style={{ color: "red", fontWeight: "bold" }}>
                  Out of Stock
                </p>
              ) : product.stockQuantity <= 10 ? (
                <p style={{ color: "orange", fontWeight: "bold" }}>
                  Low Stock
                </p>
              ) : (
                <p style={{ color: "green", fontWeight: "bold" }}>
                  In Stock
                </p>
              )}

              <button
                onClick={() => setEditingProduct({ ...product })}
              >
                Edit Product
              </button>

              <button onClick={() => deleteProduct(product.id)}>
                Delete Product
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;
