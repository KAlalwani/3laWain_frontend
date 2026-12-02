import { Navigate } from "react-router";
import { useAuth } from "../context/useAuth";

// pages for regular users only, admins are sent home
function UserRoute({ children }) {
  const { loading, user } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return <Navigate to="/sign-in" />;
  }

  if (user.role === "admin") {
    return <Navigate to="/" />;
  }

  return children;
}

export default UserRoute;
