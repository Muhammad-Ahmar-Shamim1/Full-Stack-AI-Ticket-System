import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AuthCheck({ children, protectedRoute, adminRequired }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (protectedRoute) {
      if (!token) {
        navigate("/login");
        return;
      }

      if (adminRequired && !user.isAdmin) {
        navigate("/");
        return;
      }
    } else {
      if (token) {
        navigate("/");
        return;
      }
    }

    setLoading(false);
  }, [navigate, protectedRoute, adminRequired]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return children;
}

export default AuthCheck