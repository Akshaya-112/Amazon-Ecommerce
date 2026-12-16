
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [products, setProducts] = useState(null);
  const [customers, setCustomers] = useState(null);
  const [orders, setOrders] = useState(null);
  const [payments, setPayments] = useState(null);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    setErrors([]);

    const endpoints = [
      {
        url: "/product-service/products",
        setter: setProducts,
        name: "Products"
      },
      {
        url: "/user-service/users",
        setter: setCustomers,
        name: "Customers"
      },
      {
        url: "/order-service/orders",
        setter: setOrders,
        name: "Orders"
      },
      {
        url: "/payment-service/payments",
        setter: setPayments,
        name: "Payments"
      }
    ];

    const results = await Promise.allSettled(
      endpoints.map((item) =>
        fetch(item.url).then((response) => {
          if (!response.ok) {
            throw new Error(`${item.name} service request failed`);
          }
          return response.json();
        })
      )
    );

    const failedServices = [];

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        endpoints[index].setter(result.value);
      } else {
        failedServices.push(endpoints[index].name);
        endpoints[index].setter(null);
      }
    });

    setErrors(failedServices);
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalProducts =
    products === null ? "Unavailable" : products.length;

  const totalCustomers =
    customers === null ? "Unavailable" : customers.length;

  const totalOrders =
    orders === null ? "Unavailable" : orders.length;

  const successfulPayments =
    payments === null
      ? "Unavailable"
      : payments.filter(
          (payment) => payment.paymentStatus === "SUCCESS"
        ).length;

  const totalRevenue =
    payments === null
      ? null
      : payments
          .filter((payment) => payment.paymentStatus === "SUCCESS")
          .reduce(
            (total, payment) => total + Number(payment.amount || 0),
            0
          );

  const pendingOrders =
    orders === null
      ? "Unavailable"
      : orders.filter(
          (order) =>
            order.status === "PLACED" ||
            order.status === "CONFIRMED"
        ).length;

  return (
    <div className="admin-dashboard">

      <div className="dashboard-heading">
        <div>
          <h2>Sales Dashboard</h2>
          <p>Overview of your e-commerce business</p>
        </div>

        <button
          className="dashboard-refresh-btn"
          onClick={loadDashboard}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh Data"}
        </button>
      </div>

      {errors.length > 0 && (
        <p className="dashboard-error">
          Unable to load data from: {errors.join(", ")}.
          Check that those backend services are running.
        </p>
      )}

      {loading ? (
        <p className="dashboard-loading">
          Loading dashboard data...
        </p>
      ) : (
        <>

          {/* Dashboard Statistics */}
          <div className="dashboard-cards">

            <div className="dashboard-card">
              <h3>Total Products</h3>
              <p>{totalProducts}</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Customers</h3>
              <p>{totalCustomers}</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Orders</h3>
              <p>{totalOrders}</p>
            </div>

            <div className="dashboard-card">
              <h3>Successful Payments</h3>
              <p>{successfulPayments}</p>
            </div>

            <div className="dashboard-card revenue-card">
              <h3>Total Revenue</h3>
              <p>
                {totalRevenue === null
                  ? "Unavailable"
                  : `₹${totalRevenue.toFixed(2)}`}
              </p>
            </div>

            <div className="dashboard-card">
              <h3>Pending Orders</h3>
              <p>{pendingOrders}</p>
            </div>

          </div>

          {/* Order Status Report */}
          <div className="order-report">

            <h3>Order Status Report</h3>

            {orders === null ? (
              <p>Order data is unavailable.</p>
            ) : orders.length === 0 ? (
              <p>No orders available yet.</p>
            ) : (
              <div className="order-report-grid">

                {[
                  "PLACED",
                  "CONFIRMED",
                  "SHIPPED",
                  "DELIVERED",
                  "CANCELLED"
                ].map((status) => {

                  const count = orders.filter(
                    (order) =>
                      order.status?.toUpperCase() === status
                  ).length;

                  return (
                    <div
                      className="order-report-card"
                      key={status}
                    >
                      <h4>{status}</h4>
                      <p>{count}</p>
                    </div>
                  );
                })}

              </div>
            )}

          </div>

        </>
      )}

    </div>
  );
}

export default AdminDashboard;
