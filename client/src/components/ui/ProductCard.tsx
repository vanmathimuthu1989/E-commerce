import { Link } from "react-router-dom";

function ProductCard({ product }: { product: any }) {
  return (
    <div>
      <img src={`http://localhost:5000/uploads/${product.image}`} alt={product.name} />
      
        <h3>{product.name}</h3>
       
      <p>{product.description}</p>
        <p>Price: ₹{product.price}</p>
      <Link to={`/products/${product._id}`}>View Details</Link>
    </div>
  );
}

export default ProductCard;