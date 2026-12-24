import { Navigate } from "react-router-dom";

export default function AdminGuard({ children }) {
  const isAuth = localStorage.getItem("admin_auth") === "true" && !!localStorage.getItem("admin_token");
  if (!isAuth) return <Navigate to="/admin-login" replace />;
  return children;
}