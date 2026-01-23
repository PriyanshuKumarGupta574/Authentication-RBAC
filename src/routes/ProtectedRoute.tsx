import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import React from "react";

const ProtectedRoute = ({
  children,
  role,
}: {
  children: React.ReactNode;
  role: "admin" | "author" | "user";
}) => {
  const { isAuthenticated, role: userRole } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (userRole !== role) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;
