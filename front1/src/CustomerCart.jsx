
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerCart.css";

function CustomerCart() {
  const navigate = useNavigate();

  // Get currently logged-in customer
  const customer = JSON.parse(sessionStorage.getItem("customer") || "null");
  const userId = customer?.id;

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCart = async () => {
    if (!userId) {
      navigate("/login");
      return;
    }

    try {
      setError("");

      const [cartResponse, productsResponse] = await Promise.all([
        fetch(`/cart-service/cart/${userId}`),
        fetch("/product-service/products")
      ]);

      if (!cartResponse.ok || !productsResponse.ok) {
        throw new Error("Unable to load cart");
      }

      const cartData = await cartResponse.json();
      const productData = await productsResponse.json();

      const mergedItems = cartData.map((item) => ({
        ...item,
        product: productData.find(
          (product) => product.id === item.productId
        )
      }));

      setCartItems(mergedItems);

    } catch (err) {
      console.error(err);
      setError("Unable to load your cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [userId]);

  const updateQuantity = async (item, quantity) => {
    if (quantity < 1) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch("/cart-service/cart/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: userId,
          productId: item.productId,
          quantity: quantity,
          price: item.price
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Quantity update failed");
      }

      setMessage("Quantity updated successfully!");
      await loadCart();

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const removeItem = async (productId) => {
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `/cart-service/cart/remove/${userId}/${productId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Delete failed");
      }

      setMessage("Product removed from cart!");
      await loadCart();

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  if (loading) {
    return <h2>Loading your cart...</h2>;
  }

  return (
    <div className="customer-cart">

      <h1>Shopping Cart</h1>

      <button
        className="continue-shopping"
        onClick={() => navigate("/")}
      >
        ← Continue Shopping
      </button>

      {message && <p className="cart-success">{message}</p>}
      {error && <p className="cart-error">{error}</p>}

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Amazon Cart is empty</h2>

          <button onClick={() => navigate("/")}>
            Shop Now
          </button>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={
                    item.product?.imageUrl ||
                    "https://placehold.co/200x200?text=Product"
                  }
                  alt={item.product?.name || "Product"}
                />

                <div className="cart-item-details">

                  <h3>
                    {item.product?.name || `Product ${item.productId}`}
                  </h3>

                  <p>
                    Price: ₹{Number(item.price).toFixed(2)}
                  </p>

                  <p>
                    Subtotal: ₹
                    {(Number(item.price) * item.quantity).toFixed(2)}
                  </p>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(item, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item, item.quantity + 1)
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() => removeItem(item.productId)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Subtotal</h2>

            <h3>₹{total.toFixed(2)}</h3>

            <button
              className="checkout-button"
              onClick={async () => {
                try {
                  const response = await fetch(
                    `/cart-service/cart/checkout/${userId}`,
                    { method: "POST" }
                  );

                  const result = await response.text();

                  if (!response.ok) {
                    throw new Error(result || "Checkout failed");
                  }

                  alert("Order placed successfully!");

                  await loadCart();

                } catch (error) {
                  alert(error.message);
                }
              }}
            >
              Proceed to Buy
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default CustomerCart;
