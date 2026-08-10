import { Navigate } from "react-router-dom";

function AdminRoute({ children }: any) {
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // User is not logged in
  if (!user) {
    return <Navigate to="/login" />;
  }

  // User is logged in but not an admin
  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // User is an admin
  return children;
}

export default AdminRoute;

