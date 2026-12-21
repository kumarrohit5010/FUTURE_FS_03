import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { admin } = useAuth();

  return admin ? children : <Navigate to="/admin/login" replace />;
}

export default ProtectedRoute;