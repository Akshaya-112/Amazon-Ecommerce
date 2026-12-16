
import "./AdminOrders.css";
import { useState, useEffect } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deletingAll, setDeletingAll] = useState(false);

  const statuses = [
    "PLACED",
    "CONFIRMED",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED"
  ];

  // Load all orders
  const fetchOrders = async () => {
    try {
      const response = await fetch("/order-service/orders");

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data);
      setError("");
    } catch (error) {
      console.error("Error:", error);
      setError("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);

    try {
      const response = await fetch(
        `/order-service/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status: newStatus })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      const updatedOrder = await response.json();

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId ? updatedOrder : order
        )
      );

      alert("Order status updated successfully!");
    } catch (error) {
      console.error("Status update error:", error);
      alert("Unable to update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete one order
  const handleDeleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete Order ${orderId}?`
    );

    if (!confirmDelete) return;

    setDeletingId(orderId);

    try {
      const response = await fetch(
        `/order-service/orders/${orderId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete order");
      }

      setOrders((previousOrders) =>
        previousOrders.filter((order) => order.id !== orderId)
      );

      alert("Order deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete order.");
    } finally {
      setDeletingId(null);
    }
  };

  // Delete all orders
  const handleDeleteAllOrders = async () => {
    if (orders.length === 0) {
      alert("There are no orders to delete.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete ALL customer orders? This action cannot be undone."
    );

    if (!confirmDelete) return;

    setDeletingAll(true);

    try {
      const response = await fetch("/order-service/orders", {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete all orders");
      }

      setOrders([]);
      alert("All orders deleted successfully!");
    } catch (error) {
      console.error("Delete all error:", error);
      alert("Unable to delete all orders.");
    } finally {
      setDeletingAll(false);
    }
  };

  return (
    <div className="admin-orders-container">

      <h2>Admin - Manage Customer Orders</h2>

      <button
        type="button"
        onClick={handleDeleteAllOrders}
        disabled={deletingAll || orders.length === 0}
        style={{
          backgroundColor: "#c62828",
          color: "white",
          padding: "10px 18px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        {deletingAll ? "Deleting..." : "Delete All Orders"}
      </button>

      {loading && <p>Loading orders...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <p>No customer orders found.</p>
      )}

      {!loading && !error && orders.length > 0 && (
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer ID</th>
              <th>Product ID</th>
              <th>Quantity</th>
              <th>Total Price</th>
              <th>Current Status</th>
              <th>Update Status</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.userId}</td>
                <td>{order.productId}</td>
                <td>{order.quantity}</td>
                <td>₹{Number(order.totalPrice).toFixed(2)}</td>
                <td>{order.status}</td>

                <td>
                  <select
                    value={order.status}
                    disabled={updatingId === order.id}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updatingId === order.id && (
                    <span> Updating...</span>
                  )}
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleDeleteOrder(order.id)}
                    disabled={deletingId === order.id}
                    style={{
                      backgroundColor: "#c62828",
                      color: "white",
                      border: "none",
                      padding: "7px 12px",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    {deletingId === order.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminOrders;
