import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AdminAddProduct from './AdminAddProduct';
import './App.css';
import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  // Fetch products from Spring Boot backend
  useEffect(() => {
    fetch("http://localhost:8080/products")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
      })
      .catch(error => {
        console.error("Error fetching products:", error);
      });
  }, []);

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <>
      {/* Main Navbar */}
      <header className="navbar">

        <div className="logo">amazon</div>

        <div className="location">
          <span>Deliver to</span>
          <strong>India</strong>
        </div>

        <div className="search">
          <select>
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Books</option>
          </select>

          <input type="text" placeholder="Search Amazon" />
          <button>🔍</button>
        </div>

        <div className="account">
          <span>Hello, sign in</span>
          <strong>Account & Lists</strong>
        </div>

        <div className="orders">
          <span>Returns</span>
          <strong>& Orders</strong>
        </div>

        <div className="cart">
          🛒 Cart ({cart.length})
        </div>

      </header>

      {/* Secondary Navbar */}
      <nav className="sub-navbar">
        <div className="menu-item">☰ All</div>
        <div className="menu-item">Today's Deals</div>
        <div className="menu-item">Customer Service</div>
        <div className="menu-item">Registry</div>
        <div className="menu-item">Gift Cards</div>
        <div className="menu-item">Sell</div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Big Deals. Great Savings.</h1>
          <p>Discover the latest products at amazing prices.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">

        <div className="category-card">
          <h2>Electronics</h2>
          <div className="category-image electronics"></div>
          <p>Explore gadgets</p>
        </div>

        <div className="category-card">
          <h2>Fashion</h2>
          <div className="category-image fashion"></div>
          <p>Trending styles</p>
        </div>

        <div className="category-card">
          <h2>Home & Kitchen</h2>
          <div className="category-image home"></div>
          <p>Upgrade your home</p>
        </div>

        <div className="category-card">
          <h2>Books</h2>
          <div className="category-image books"></div>
          <p>Read something new</p>
        </div>

      </section>

      {/* Products Section - Dynamically Loaded */}
      <section className="products-section">

        <h2>Today's Deals</h2>

        <div className="products-container">

          {products.length === 0 ? (
            <p>No products available yet.</p>
          ) : (

            products.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image">
                  🛍️
                </div>

                <h3>{product.name}</h3>

                <p className="price">₹{product.price}</p>

                <p className="rating">Product Description</p>
                <p>{product.description}</p>

                <p>Stock: {product.stockQuantity}</p>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>

              </div>

            ))

          )}

        </div>

      </section>

    </>
  );
}

export default App;
