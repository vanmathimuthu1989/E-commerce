import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "15px",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "white" }}>Home</Link>

      <Link to="/products" style={{ color: "white" }}>
        Products
      </Link>

      <Link to="/cart" style={{ color: "white" }}>
        Cart
      </Link>

      <Link to="/orders" style={{ color: "white" }}>
        My Orders
      </Link>

      <Link to="/login" style={{ color: "white" }}>
        Login
      </Link>
    </nav>
  );
}

export default Navbar;