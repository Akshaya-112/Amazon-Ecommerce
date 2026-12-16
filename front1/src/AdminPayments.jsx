
import "./AdminPayments.css";
import { useState, useEffect } from "react";

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/payment-service/payments")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch payments");
        }
        return response.json();
      })
      .then((data) => {
        setPayments(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Payment error:", error);
        setError("Unable to load payment records.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="admin-payments-container">
      <h2>Admin - Payment Management</h2>

      {loading && <p>Loading payments...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && payments.length === 0 && (
        <p>No payment transactions found.</p>
      )}

      {!loading && !error && payments.length > 0 && (
        <table className="payments-table">
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Order ID</th>
              <th>Customer ID</th>
              <th>Amount</th>
              <th>Payment Method</th>
              <th>Payment Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{payment.orderId}</td>
                <td>{payment.userId}</td>
                <td>₹{Number(payment.amount).toFixed(2)}</td>
                <td>{payment.paymentMethod}</td>
                <td>
                  <strong
                    style={{
                      color:
                        payment.paymentStatus === "SUCCESS"
                          ? "green"
                          : payment.paymentStatus === "FAILED"
                          ? "red"
                          : "orange"
                    }}
                  >
                    {payment.paymentStatus}
                  </strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminPayments;
