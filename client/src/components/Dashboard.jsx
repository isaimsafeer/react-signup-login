import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // ✅ Get user data from localStorage
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // If no user found, redirect to login
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    // ✅ Remove user data
    localStorage.removeItem("user");

    // Optional: show a small delay for logout animation
    setTimeout(() => {
      navigate("/login");
    }, 300);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4 text-center" style={{ width: "100%", maxWidth: "500px" }}>
        <h2 className="mb-3">Welcome to Client Portal</h2>

        {user ? (
          <>
            <h4 className="text-primary mb-3">Hello, {user.name} 👋</h4>
            <p className="text-muted mb-4">{user.email}</p>

            <button className="btn btn-danger w-100" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <p>Loading user data...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
