
import "./AdminCustomers.css";
import { useState, useEffect } from "react";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchCustomers = () => {
    fetch("/user-service/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }
        return response.json();
      })
      .then((data) => {
        setCustomers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load customers.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleStatusChange = async (customerId, action) => {
    setUpdatingId(customerId);
    setError("");

    try {
      const response = await fetch(
        `/user-service/users/${customerId}/${action}`,
        {
          method: "PUT"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update customer status");
      }

      const updatedCustomer = await response.json();

      setCustomers((previousCustomers) =>
        previousCustomers.map((customer) =>
          customer.id === customerId ? updatedCustomer : customer
        )
      );

      alert("Customer status updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to update customer status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase();

    return (
      (customer.name || "").toLowerCase().includes(searchText) ||
      (customer.email || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="admin-customers-container">
      <h2>Admin - Manage Customers</h2>

      <input
        type="text"
        className="customer-search"
        placeholder="Search by customer name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading customers...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && customers.length === 0 && (
        <p>No registered customers found.</p>
      )}

      {!loading && !error && customers.length > 0 &&
        filteredCustomers.length === 0 && (
          <p>No matching customers found.</p>
      )}

      {!loading && !error && filteredCustomers.length > 0 && (
        <table className="customers-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Account Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone || "Not provided"}</td>

                <td>
                  <strong
                    style={{
                      color:
                        customer.status === "BLOCKED"
                          ? "red"
                          : "green"
                    }}
                  >
                    {customer.status || "ACTIVE"}
                  </strong>
                </td>

                <td>
                  {customer.status === "BLOCKED" ? (
                    <button
                      className="unblock-customer-btn"
                      disabled={updatingId === customer.id}
                      onClick={() =>
                        handleStatusChange(customer.id, "unblock")
                      }
                    >
                      {updatingId === customer.id
                        ? "Updating..."
                        : "Unblock"}
                    </button>
                  ) : (
                    <button
                      className="block-customer-btn"
                      disabled={updatingId === customer.id}
                      onClick={() =>
                        handleStatusChange(customer.id, "block")
                      }
                    >
                      {updatingId === customer.id
                        ? "Updating..."
                        : "Block"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminCustomers;
