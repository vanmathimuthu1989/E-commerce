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

    <div>

      <h1>Checkout</h1>


      <h2>Order Summary</h2>


      {
        cart.cart.items.map((item:any) => (

          <div key={item._id}>

            <p>
              {item.product.name}
            </p>

            <p>
              Quantity: {item.quantity}
            </p>

            <p>
              Price: ₹{item.product.price}
            </p>

          </div>

        ))
      }


      <h2>
        Total: ₹{cart.total}
      </h2>


      <button onClick={handlePlaceOrder}>
        Place Order
      </button>


    </div>

  );

}


export default Checkout;