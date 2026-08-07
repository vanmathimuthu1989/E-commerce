import { Link } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";

function AdminDashboard() {
  return (
    <div
      style={{
        padding: "30px",
        background: "var(--bg-color)",
        minHeight: "100vh",
      }}
    >
      <AdminNavbar />
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Admin Dashboard
      </h1>

      <div>
        <Link
          to="/admin/products"
          style={{ textDecoration: "none" }}
        >
          <div style={cardStyle}>
            <h2>📦 Products</h2>
            <p>Manage Products</p>
          </div>
        </Link>

        <Link
          to="/admin/orders"
          style={{ textDecoration: "none" }}
        >
          <div style={cardStyle}>
            <h2>🛒 Orders</h2>
            <p>Manage Orders</p>
          </div>
        </Link>

        <Link
          to="/admin/users"
          style={{ textDecoration: "none" }}
        >
          <div style={cardStyle}>
            <h2>👥 Users</h2>
            <p>Manage Users</p>
          </div>
        </Link>

        <Link
          to="/admin/analytics"
          style={{ textDecoration: "none" }}      
    >
          <div style={cardStyle}>
            <h2>📊 Analytics</h2 >
            <p>Sales Reports</p>
          </div>
        </Link>

        <Link
  to="/admin/settings"
  style={{ textDecoration: "none" }}
>
  <div style={cardStyle}>
    <h2>⚙️ Settings</h2>
    <p>Manage Admin Settings</p>
  </div>
</Link>

        
      </div>
      
    </div>
    
  );
}

const cardStyle = {
  background: "var(--card-bg)",
  color: "var(--text-color)",
  padding: "25px",
  borderRadius: "10px",
  textAlign: "center" as const,
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  cursor: "pointer",
  transition: "0.3s",
};

export default AdminDashboard;