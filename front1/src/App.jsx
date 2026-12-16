
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CustomerHome from "./CustomerHome";
import CustomerProductDetails from "./CustomerProductDetails";
import CustomerCart from "./CustomerCart";
import CustomerOrders from "./CustomerOrders";
import AdminPanel from "./AdminPanel";

import Login from "./Login";
import Signup from "./Signup";

import "./App.css";

// Protect customer pages
function ProtectedRoute({ children }) {
  const customer = sessionStorage.getItem("customer");

  if (!customer) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Customer Home */}
        <Route path="/" element={<CustomerHome />} />

        {/* Product Details */}
        <Route
          path="/product/:id"
          element={<CustomerProductDetails />}
        />

        {/* Protected Customer Cart */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CustomerCart />
            </ProtectedRoute>
          }
        />

        {/* Protected Customer Orders */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <CustomerOrders />
            </ProtectedRoute>
          }
        />

        {/* Login and Signup */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Invalid URL */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
