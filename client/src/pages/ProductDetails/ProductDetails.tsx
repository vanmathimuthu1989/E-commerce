import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/productService";
import { addToCart } from "../../services/cartService";


function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState<any>(null);


  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const data = await getProductById(id!);

        setProduct(data);

      } catch(error) {

        console.log(error);

      }

    };

    fetchProduct();

  }, [id]);


  // ADD HERE 👇
  const handleAddToCart = async () => {

    try {

      const response = await addToCart(product._id);

      alert("Product added to cart");

      console.log(response);

    } catch(error:any) {

      alert(
        error.response?.data?.message || "Add to cart failed"
      );

    }

  };


  if (!product) {
    return <h2>Loading...</h2>;
  }


  return (
    <div>

      <h1>{product.name}</h1>

      <p>{product.description}</p>

      <h2>Price: ₹{product.price}</h2>


      <button onClick={handleAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}


export default ProductDetails;