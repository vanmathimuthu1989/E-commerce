import { Link } from "react-router-dom";

function ProductCard({ product }: { product: any }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "15px",
        width: "250px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        backgroundColor: "#fff"
      }}
    >

      <img
        src={`http://localhost:5000/uploads/${product.image}`}
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />


      <h3
        style={{
          marginTop: "15px"
        }}
      >
        {product.name}
      </h3>


      <p>
        {product.description}
      </p>


      <p>
        <b>
          Price: ₹{product.price}
        </b>
      </p>


      <p>
        Stock: {product.stock}
      </p>


      <Link
        to={`/products/${product._id}`}
        style={{
          display: "inline-block",
          marginTop: "10px",
          padding: "8px 15px",
          background: "#1976d2",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px"
        }}
      >
        View Details
      </Link>

    </div>
  );
}

export default ProductCard;