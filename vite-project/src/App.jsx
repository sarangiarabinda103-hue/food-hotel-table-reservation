 import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

// Import Navbar and pages
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Reservation from "./pages/Reservation";
import Payment from "./pages/Payment";
import AdminLogin from "./pages/AdminLogin";
import AdminRegistration from "./pages/AdminRegistration";
import AdminDashboard from "./pages/AdminDashboard";

// Protected Route Component
function ProtectedRoute({ children }) {
  const currentAdmin = localStorage.getItem('currentAdmin');

  if (!currentAdmin) {
    // Show message and redirect to login
    alert('Please log in to access the admin dashboard.');
    window.location.href = '/admin-login';
    return null;
  }

  return children;
}

function App() {
  const [authKey, setAuthKey] = useState(0);

  // Listen for auth changes to force navbar re-render
  useEffect(() => {
    const handleAuthChange = () => {
      setAuthKey(prev => prev + 1);
    };

    window.addEventListener('storage', handleAuthChange);
    return () => window.removeEventListener('storage', handleAuthChange);
  }, []);

  return (
    <BrowserRouter>
      {/* Navbar visible on all pages */}
      <Navbar key={authKey} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-registration" element={<AdminRegistration />} />
        <Route path="/admin-dashboard" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;