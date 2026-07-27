import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px 20px"
      }}
    >

      <h1
        style={{
          fontSize: "42px",
          marginBottom: "20px"
        }}
      >
        Welcome to SmartShop
      </h1>


      <p
        style={{
          fontSize: "20px",
          color: "#555",
          maxWidth: "600px",
          margin: "auto"
        }}
      >
        Discover quality products at the best prices.
        Shop online with a simple and secure experience.
      </p>


      <Link
        to="/products"
        style={{
          display: "inline-block",
          marginTop: "30px",
          padding: "12px 25px",
          background: "#1976d2",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px",
          fontSize: "18px"
        }}
      >
        Shop Now
      </Link>


    </div>
  );
}

export default Home;