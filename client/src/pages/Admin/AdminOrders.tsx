import { useEffect, useState } from "react";
import { getAllOrders,updateOrderStatus } from "../../services/orderService";
import { Link } from "react-router-dom";

function AdminOrders() {

  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

  const fetchOrders = async () => {

   try {

  const data = await getAllOrders();

  console.log("Admin Orders Response:", data);

  setOrders(data.orders);

}
catch(error) {

  console.log(error);

}
finally{

  setLoading(false);

}

  };



  fetchOrders();

}, []);

const handleStatusUpdate = async (
  id: string,
  status: string
) => {

  try {

    await updateOrderStatus(id, status);

    alert("Order status updated");

    const data = await getAllOrders();

    setOrders(data.orders);

  } catch(error) {

    console.log(error);

    alert("Status update failed");

  }

};

    if(loading){

  return <h2>Loading Orders...</h2>;

}


  return (

    <div style={{ padding: "20px" }}>

      <Link to="/admin/dashboard">

<button>
Back Dashboard
</button>

</Link>

      <hr />

      {
        orders.length === 0 ? (

          <p>No orders found</p>

        ) : (

          orders.map((order:any) => (

            <div
key={order._id}
style={{
 border:"1px solid #ddd",
 padding:"20px",
 marginBottom:"20px",
 borderRadius:"10px",
 background:"#fff",
 boxShadow:"0 3px 10px rgba(0,0,0,0.1)"
}}
>

              <h3>
            Order ID: {order._id}
            </h3>

            <p>
                Customer: {order.user?.name || "User"}
            </p>

            <p>
                Email: {order.user?.email || ""}
            </p>

            <strong>
Status:
</strong>


<select
style={{
marginLeft:"10px",
padding:"8px",
borderRadius:"5px"
}}
value={order.status}
onChange={(e)=>
handleStatusUpdate(
order._id,
e.target.value
)
}
>

            <option value="Pending">
            Pending
            </option>

            <option value="Processing">
            Processing
            </option>

            <option value="Shipped">
            Shipped
            </option>

            <option value="Delivered">
            Delivered
            </option>

            <option value="Cancelled">
            Cancelled
            </option>

            </select>

            <p>
               Total: ₹{order.totalAmount || order.total}
            </p>


            <h4
style={{
borderBottom:"1px solid #ddd",
paddingBottom:"5px"
}}
>
Products
</h4>

            {
            order.items.map((item:any) => (

            <div key={item._id}>

            <p>
    Product:
    {
      item.product
      ?
      item.product.name
      :
      "Deleted Product"
    }
</p>

            <p>
                Quantity: {item.quantity}
            </p>

            <p>
                Price: ₹{item.price}
            </p>

            </div>

            ))
        }
            </div>

          ))

        )
      }


    </div>

  );

}


export default AdminOrders;