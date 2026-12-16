
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerOrders.css";

// Order Tracking Component
function OrderTracking({ status }) {
  const steps = [
    "PLACED",
    "CONFIRMED",
    "SHIPPED",
    "DELIVERED"
  ];

  const currentStep = steps.indexOf(
    String(status || "").trim().toUpperCase()
  );

  return (
    <div className="order-tracking">
      <h4>Order Tracking</h4>

      <div className="tracking-steps">
        {steps.map((step, index) => (
          <div className="tracking-step" key={step}>
            <div
              className={
                index <= currentStep
                  ? "tracking-circle completed"
                  : "tracking-circle"
              }
            >
              {index <= currentStep ? "✓" : index + 1}
            </div>

            <span>{step}</span>
          </div>
        ))}
      </div>

      <p className="tracking-message">
        {currentStep === 0 && "Your order has been placed."}
        {currentStep === 1 && "Your order has been confirmed."}
        {currentStep === 2 && "Your package has been shipped!"}
        {currentStep === 3 && "Your order has been delivered!"}

        {String(status || "").trim().toUpperCase() === "CANCELLED" &&
          "This order has been cancelled."}

        {currentStep === -1 &&
          String(status || "").trim().toUpperCase() !== "CANCELLED" &&
          "Order status is being updated."}
      </p>
    </div>
  );
}

// Main Customer Orders Component
function CustomerOrders() {
  const navigate = useNavigate();

  const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
  );

  const userId = customer?.id;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  // Load customer orders
  const loadOrders = async () => {
    if (!userId) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("/order-service/orders");

      if (!response.ok) {
        throw new Error("Unable to load orders");
      }

      const orderData = await response.json();

      // Show only orders belonging to logged-in customer
      const customerOrders = orderData.filter(
        order => Number(order.userId) === Number(userId)
      );

      setOrders(customerOrders);
      setError("");

    } catch (err) {
      console.error(err);
      setError("Unable to load your orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [userId]);

  // Cancel order
  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingId(orderId);
      setMessage("");
      setError("");

      const response = await fetch(
        `/order-service/orders/${orderId}/cancel`,
        {
          method: "PUT"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Unable to cancel order."
        );
      }

      setOrders(previousOrders =>
        previousOrders.map(order =>
          Number(order.id) === Number(orderId)
            ? { ...order, ...data }
            : order
        )
      );

      setMessage(`Order #${orderId} cancelled successfully!`);

    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to cancel order. Please try again.");
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <h2 className="orders-loading">Loading your orders...</h2>;
  }

  return (
    <div className="customer-orders">

      <h1>Your Orders</h1>

      <button
        className="orders-home-button"
        onClick={() => navigate("/")}
      >
        ← Continue Shopping
      </button>

      {message && (
        <p className="orders-success">{message}</p>
      )}

      {error && (
        <p className="orders-error">{error}</p>
      )}

      {!error && orders.length === 0 && (
        <div className="no-orders">
          <h2>You haven't placed any orders yet.</h2>

          <button onClick={() => navigate("/")}>
            Start Shopping
          </button>
        </div>
      )}

      {!error && orders.map(order => {

        const status = String(order.status || "")
          .trim()
          .toUpperCase();

        return (
          <div className="customer-order-card" key={order.id}>

            <div className="order-card-header">

              <h3>Order #{order.id}</h3>

              <span className={`order-status ${status.toLowerCase()}`}>
                {status || "Unknown"}
              </span>

            </div>

            <div className="order-card-content">

              <img
                className="order-product-image"
                src={
                  order.productImageUrl ||
                  "https://placehold.co/250x200?text=Product"
                }
                alt={order.productName || "Ordered product"}
              />

              <div className="order-product-details">

                <h2>
                  {order.productName || `Product ${order.productId}`}
                </h2>

                <p>
                  <strong>Price:</strong> ₹
                  {Number(order.productPrice || 0).toFixed(2)}
                </p>

                <p>
                  <strong>Quantity:</strong> {order.quantity}
                </p>

                <p>
                  <strong>Total:</strong> ₹
                  {Number(order.totalPrice).toFixed(2)}
                </p>

                {(
                  status === "PLACED" ||
                  status === "CONFIRMED"
                ) && (
                  <button
                    className="cancel-order-button"
                    onClick={() => handleCancelOrder(order.id)}
                    disabled={cancellingId === order.id}
                  >
                    {cancellingId === order.id
                      ? "Cancelling..."
                      : "Cancel Order"}
                  </button>
                )}

                <OrderTracking status={status} />

              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default CustomerOrders;
