import { useEffect, useState } from "react";
import { getCart, removeFromCart,updateCartQuantity } from "../../services/cartService";
import { Link } from "react-router-dom";

function Cart() {

  const [cart, setCart] = useState<any>(null);


  useEffect(() => {

    const fetchCart = async () => {

      try {

        const data = await getCart();

        setCart(data);

        console.log(data);

      } catch(error) {

        console.log(error);

      }

    };


    fetchCart();

  }, []);

  const handleRemove = async (productId: string) => {

  try {

    await removeFromCart(productId);

    alert("Product removed from cart");

    const updatedCart = await getCart();

    setCart(updatedCart);

  } catch(error:any) {

    alert(
      error.response?.data?.message || "Remove failed"
    );

  }

};
const handleQuantityChange = async (
  productId: string,
  quantity: number
) => {

  try {

    await updateCartQuantity(productId, quantity);

    const updatedCart = await getCart();

    setCart(updatedCart);

  } catch(error:any) {

    alert(
      error.response?.data?.message || "Quantity update failed"
    );

  }

};


  if (!cart) {
    return <h2>Loading Cart...</h2>;
  }

  

 return (

<div
  style={{
    padding:"30px",
    maxWidth:"900px",
    margin:"auto"
  }}
>

<h1>
  My Cart 🛒
</h1>


{cart.cart.items.length === 0 ? (

  <h2>
    Your cart is empty
  </h2>

) : (

cart.cart.items.map((item:any)=>(

<div
key={item._id}
style={{
 display:"flex",
 gap:"25px",
 alignItems:"center",
 border:"1px solid #ddd",
 padding:"20px",
 marginBottom:"20px",
 borderRadius:"12px",
 background:"#fff",
 boxShadow:"0 3px 8px rgba(0,0,0,0.1)"
}}
>


<img
src={`http://localhost:5000/uploads/${item.product.image}`}
alt={item.product.name}
style={{
 width:"150px",
 height:"150px",
 objectFit:"cover",
 borderRadius:"10px"
}}
/>


<div>

<h2>
{item.product.name}
</h2>


<p>
Price:
<b> ₹{item.product.price}</b>
</p>


<div
style={{
display:"flex",
alignItems:"center",
gap:"15px"
}}
>


<button
onClick={() =>
handleQuantityChange(
item.product._id,
item.quantity - 1
)
}
disabled={item.quantity <= 1}
>
-
</button>


<span>
Quantity: {item.quantity}
</span>


<button
onClick={() =>
handleQuantityChange(
item.product._id,
item.quantity + 1
)
}
>
+
</button>


</div>


<button
onClick={() =>
handleRemove(item.product._id)
}
style={{
marginTop:"15px",
background:"red",
color:"white",
border:"none",
padding:"8px 15px",
borderRadius:"5px",
cursor:"pointer"
}}
>
Remove
</button>


</div>


</div>


))

)}



<div
style={{
marginTop:"30px",
padding:"20px",
borderTop:"2px solid #ddd"
}}
>

<h2>
Total: ₹{cart.total}
</h2>


<Link to="/checkout">

<button
style={{
background:"#1976d2",
color:"white",
padding:"12px 25px",
border:"none",
borderRadius:"6px",
cursor:"pointer",
fontSize:"16px"
}}
>
Proceed to Checkout
</button>

</Link>


</div>


</div>

);

}


export default Cart;