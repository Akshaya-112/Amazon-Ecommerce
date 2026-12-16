
import { useState } from "react";

import AdminDashboard from "./AdminDashboard";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import AdminCustomers from "./AdminCustomers";
import AdminPayments from "./AdminPayments";

function AdminPanel() {
  const [activeSection, setActiveSection] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "products", icon: "📦", label: "Products" },
    { id: "orders", icon: "🛒", label: "Orders" },
    { id: "customers", icon: "👥", label: "Customers" },
    { id: "payments", icon: "💳", label: "Payments" }
  ];

  const currentTitle =
    menuItems.find((item) => item.id === activeSection)?.label ||
    "Admin Dashboard";

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>amazon</h2>
          <span>ADMIN PANEL</span>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <p>Store Management</p>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="admin-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={
                activeSection === item.id
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
              onClick={() => setActiveSection(item.id)}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>Amazon E-Commerce</p>
          <span>Admin Management System</span>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h2>{currentTitle}</h2>
            <p>Welcome to your store management panel</p>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-status-dot"></span> Admin
          </div>
        </header>

        {activeSection === "dashboard" && <AdminDashboard />}
        {activeSection === "products" && <AdminProducts />}
        {activeSection === "orders" && <AdminOrders />}
        {activeSection === "customers" && <AdminCustomers />}
        {activeSection === "payments" && <AdminPayments />}
      </main>
    </div>
  );
}

export default AdminPanel;
