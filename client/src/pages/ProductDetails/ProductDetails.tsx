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

<div
style={{
  maxWidth:"900px",
  margin:"auto",
  padding:"30px"
}}
>

<div
style={{
 display:"flex",
 gap:"40px",
 alignItems:"center",
 border:"1px solid #ddd",
 borderRadius:"15px",
 padding:"30px",
 boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
}}
>


<div>

<img
src={`http://localhost:5000/uploads/${product.image}`}
alt={product.name}
style={{
 width:"350px",
 height:"350px",
 objectFit:"cover",
 borderRadius:"12px"
}}
/>

</div>



<div>

<h1>
{product.name}
</h1>


<p
style={{
fontSize:"18px",
color:"#555"
}}
>
{product.description}
</p>


<h2
style={{
color:"#1976d2"
}}
>
Price: ₹{product.price}
</h2>


<p>
Category: {product.category}
</p>


<p>
Stock: {product.stock}
</p>



<button
onClick={handleAddToCart}
style={{
padding:"12px 25px",
background:"#1976d2",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px"
}}
>
Add to Cart 🛒
</button>


</div>


</div>

</div>

);
}


export default ProductDetails;