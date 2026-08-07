import { Link, useLocation } from "react-router-dom";

function AdminNavbar() {

  const location = useLocation();

  const linkStyle = (path: string) => ({
    color: location.pathname === path ? "#fff" : "#ddd",
    background: location.pathname === path ? "#1976d2" : "transparent",
    textDecoration: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    fontWeight: "bold",
  });

  return (
    <nav
      style={{
        display: "flex",
        gap: "15px",
        padding: "15px 20px",
        background: "#222",
        marginBottom: "25px",
        alignItems: "center",
      }}
    >
      <Link to="/admin/dashboard" style={linkStyle("/admin/dashboard")}>
        Dashboard
      </Link>

      <Link to="/admin/products" style={linkStyle("/admin/products")}>
        Products
      </Link>

      <Link to="/admin/orders" style={linkStyle("/admin/orders")}>
        Orders
      </Link>

      <Link to="/admin/users" style={linkStyle("/admin/users")}>
        Users
      </Link>

        <Link to="/admin/analytics" style={linkStyle("/admin/analytics")}>  
        Analytics   
    </Link>

      <Link to="/admin/profile" style={linkStyle("/admin/profile")}>
        Profile
      </Link>

      <Link to="/admin/settings">Settings</Link>

      
    </nav>
  );
}
    

export default AdminNavbar;