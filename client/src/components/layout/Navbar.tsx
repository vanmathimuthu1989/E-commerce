import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        padding: "15px 30px",
        display: "flex",
        gap: "25px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >

      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "center",
        }}
      >

        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "18px"
          }}
        >
          SmartShop
        </Link>


        <Link
          to="/products"
          style={{
            color: "white",
            textDecoration: "none"
          }}
        >
          Products
        </Link>


        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none"
          }}
        >
          Cart
        </Link>


        <Link
          to="/orders"
          style={{
            color: "white",
            textDecoration: "none"
          }}
        >
          My Orders
        </Link>

      </div>


      <div>

        <Link
          to="/login"
          style={{
            color:"white",
            textDecoration:"none",
            padding:"8px 15px",
            border:"1px solid white",
            borderRadius:"5px"
          }}
        >
          Login
        </Link>

      </div>


    </nav>
  );
}

export default Navbar;