
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";



export default function ProtectedRoute({ children }) {
  const consent = Cookies.get("user_consent");

  if (!consent) {
    return <Navigate to="/consent" replace />;
  }

  return <>{children}</>;
}
