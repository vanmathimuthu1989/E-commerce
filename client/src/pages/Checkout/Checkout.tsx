import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart } from "../../services/cartService";
import { placeOrder } from "../../services/orderService";


function Checkout() {
    const navigate = useNavigate();
  const [cart, setCart] = useState<any>(null);
    

  useEffect(() => {

    const fetchCart = async () => {

      try {

        const data = await getCart();

        setCart(data);

      } catch(error) {

        console.log(error);

      }

    };


    fetchCart();

  }, []);


  const handlePlaceOrder = async () => {

  try {

    const response = await placeOrder();

    console.log(response);

    alert("Order placed successfully");

    navigate("/order-success");

  } catch(error:any) {

    alert(
      error.response?.data?.message || "Order failed"
    );

  }

};

  if (!cart) {
    return <h2>Loading...</h2>;
  }


  return (

<div
style={{
  maxWidth:"800px",
  margin:"auto",
  padding:"30px"
}}
>

<h1>
  Checkout 💳
</h1>


<div
style={{
 border:"1px solid #ddd",
 borderRadius:"12px",
 padding:"20px",
 boxShadow:"0 3px 10px rgba(0,0,0,0.1)"
}}
>

<h2>
 Order Summary
</h2>


{
cart.cart.items.map((item:any)=>(

<div
key={item._id}
style={{
 display:"flex",
 justifyContent:"space-between",
 borderBottom:"1px solid #eee",
 padding:"15px 0"
}}
>


<div>

<h3>
{item.product.name}
</h3>


<p>
Quantity: {item.quantity}
</p>


</div>


<div>

<p>
₹{item.product.price}
</p>

</div>


</div>


))
}



<h2
style={{
textAlign:"right",
marginTop:"25px"
}}
>
Total: ₹{cart.total}
</h2>


<button
onClick={handlePlaceOrder}
style={{
width:"100%",
padding:"15px",
background:"#1976d2",
color:"white",
border:"none",
borderRadius:"8px",
fontSize:"18px",
cursor:"pointer"
}}
>
Place Order
</button>


</div>


</div>

);

}


export default Checkout;