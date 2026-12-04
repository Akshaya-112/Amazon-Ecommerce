
import { useState, useEffect } from "react";
import AdminAddProduct from "./AdminAddProduct";
import "./App.css";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Get products from Spring Boot backend
  useEffect(() => {
    fetch("/product-service/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setError("Unable to load products. Please check your backend.");
        setLoading(false);
      });
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>amazon</h2>

        <div>
          <p>Deliver to</p>
          <strong>India</strong>
        </div>

        <input
          type="text"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <p>Hello, sign in</p>
          <strong>Account & Lists</strong>
        </div>

        <div>
          <p>Returns</p>
          <strong>& Orders</strong>
        </div>

        <div>
          <strong>Cart ({cart.length})</strong>
        </div>
      </nav>

      {/* Sub Navbar */}
      <div className="sub-navbar">
        <span>☰ All</span>
        <span>Today's Deals</span>
        <span>Customer Service</span>
        <span>Registry</span>
        <span>Gift Cards</span>
        <span>Sell</span>
      </div>

      {/* Hero Banner */}
      <div className="hero">
        <h1>Welcome to Amazon</h1>
        <p>Discover amazing products at great prices</p>
      </div>

      {/* Admin Add Product */}
      <AdminAddProduct
        onProductAdded={(newProduct) => {
          setProducts((previousProducts) => [
            ...previousProducts,
            newProduct
          ]);
        }}
      />

      {/* Products Section */}
      <div className="products-section">
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

        <div className="products-container">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>

              {/* Product Image */}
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

              <p>Available Stock: {product.stockQuantity}</p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
