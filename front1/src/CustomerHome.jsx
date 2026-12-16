


import { useEffect, useState } from "react";
import "./CustomerHome.css";
import { useNavigate } from "react-router-dom";

function CustomerHome() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [customer, setCustomer] = useState(() => {
    const savedCustomer = sessionStorage.getItem("customer");
    return savedCustomer ? JSON.parse(savedCustomer) : null;
  });

  useEffect(() => {
    fetch("/product-service/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load products");
        }
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => {
        console.error(err);
        setError("Unable to load products. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("customer");
    setCustomer(null);
    setShowAccountMenu(false);
    alert("You have logged out successfully!");
    navigate("/");
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearch("");
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="customer-page">

      {/* Main Navbar */}
      <header className="customer-navbar">

        <div
          className="customer-logo"
          onClick={() => {
            handleCategoryClick("All");
            navigate("/");
          }}
          style={{ cursor: "pointer" }}
        >
          amazon
        </div>

        <div className="customer-search">
          <input
            type="text"
            placeholder="Search Amazon products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button">🔍</button>
        </div>

        {/* Account Dropdown */}
        <div className="account-menu-container">

          <div
            className="customer-nav-item account-menu-trigger"
            onClick={() => setShowAccountMenu(!showAccountMenu)}
          >
            <span>
              Hello, {customer ? customer.name : "Sign in"}
            </span>
          </div>

          {showAccountMenu && (
            <div className="account-dropdown">

              {customer ? (
                <>
                  <p>Welcome, <strong>{customer.name}</strong>!</p>
                  <p>{customer.email}</p>

                  <button
                    className="account-signin-button"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="account-signin-button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      navigate("/login");
                    }}
                  >
                    Sign in
                  </button>

                  <button
                    className="account-signup-button"
                    onClick={() => {
                      setShowAccountMenu(false);
                      navigate("/signup");
                    }}
                  >
                    Create account
                  </button>
                </>
              )}

            </div>
          )}

        </div>

        {/* Returns & Orders */}
        <div
          className="customer-nav-item"
          onClick={() => navigate("/orders")}
          style={{ cursor: "pointer" }}
        >
          Returns & Orders
        </div>

        {/* Cart */}
        <div
          className="customer-nav-item cart-nav"
          onClick={() => navigate("/cart")}
        >
          🛒 Cart
        </div>

      </header>

      {/* Categories Navbar */}
      <nav className="customer-subnav">
        {["All", "Today's Deals", "Electronics", "Fashion", "Home", "Books"].map(
          (category) => (
            <span
              key={category}
              onClick={() => {
                if (category === "Today's Deals") {
                  alert("Today's Deals feature is not available yet.");
                  return;
                }

                handleCategoryClick(category);
              }}
              style={{
                cursor: "pointer",
                fontWeight:
                  selectedCategory === category ? "bold" : "normal",
                borderBottom:
                  selectedCategory === category
                    ? "2px solid white"
                    : "2px solid transparent"
              }}
            >
              {category === "All" ? "☰ All" : category}
            </span>
          )
        )}
      </nav>

      {/* Hero Banner */}
      <section className="customer-hero">
        <h1>Welcome to Amazon</h1>
        <p>Discover amazing products at great prices.</p>
        <p>Everything you need, all in one place!</p>
      </section>

      {/* Products Section */}
      <section className="customer-products-section">

        <h2>
          {search
            ? "Search Results"
            : selectedCategory === "All"
              ? "Explore Our Products"
              : `${selectedCategory} Products`}
        </h2>

        {loading && (
          <p className="customer-loading">Loading products...</p>
        )}

        {error && (
          <p className="customer-error">{error}</p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="customer-empty">
            {search
              ? "No matching products found."
              : `No products available in ${selectedCategory}.`}
          </p>
        )}

        <div className="customer-product-grid">

          {filteredProducts.map((product) => (
            <div className="customer-product-card" key={product.id}>

              <img
                className="customer-product-image"
                src={
                  product.imageUrl ||
                  "https://placehold.co/250x200?text=Product"
                }
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p className="customer-product-description">
                {product.description}
              </p>

              <p className="customer-product-price">
                ₹{Number(product.price).toFixed(2)}
              </p>

              <p className={
                product.stockQuantity > 0
                  ? "customer-stock"
                  : "customer-stock customer-unavailable"
              }>
                {product.stockQuantity > 0
                  ? "In Stock"
                  : "Currently unavailable"}
              </p>

              <button
                className="customer-view-button"
                type="button"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View Product
              </button>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default CustomerHome;
