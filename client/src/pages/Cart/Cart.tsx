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

  <div style={{ padding: "20px" }}>

    <h1>My Cart</h1>


    {cart.cart.items.map((item:any) => (

      <div
        key={item._id}
        style={{
          display: "flex",
          gap: "20px",
          border: "1px solid #ddd",
          padding: "15px",
          marginBottom: "15px",
          borderRadius: "10px"
        }}
      >

        <img
          src={`http://localhost:5000/uploads/${item.product.image}`}
          alt={item.product.name}
          width="120"
          height="120"
        />


        <div>

          <h3>
            {item.product.name}
          </h3>


          <p>
            Price: ₹{item.product.price}
          </p>


          <div>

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


  <span style={{ margin: "0 15px" }}>
    {item.quantity}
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


          <button onClick={() => handleRemove(item.product._id)}>
            Remove
          </button>


        </div>


      </div>

    ))}


    <h2>
      Total: ₹{cart.total}
    </h2>

    <a href="/checkout">
    <Link to="/checkout">
    <button>
    Checkout
    </button>
    </Link>
    </a>


  </div>

);

}


export default Cart;