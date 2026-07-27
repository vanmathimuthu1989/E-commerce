import { useEffect, useState } from "react";
import { getAllOrders,updateOrderStatus } from "../../services/orderService";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";

function AdminOrders() {

  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const getStatusColor = (status: string) => {

  switch (status) {

    case "Pending":
      return "#ff9800";

    case "Processing":
      return "#2196f3";

    case "Shipped":
      return "#9c27b0";

    case "Delivered":
      return "#4caf50";

    case "Cancelled":
      return "#f44336";

    default:
      return "#777";

  }

};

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

  <AdminNavbar />

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    <h1>Manage Orders</h1>

    <Link to="/admin/dashboard">
      <button
        style={{
          background: "#1976d2",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Dashboard
      </button>
    </Link>
  </div>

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

            <div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
marginBottom:"15px"
}}
>

<span
style={{
background:getStatusColor(order.status),
color:"white",
padding:"6px 12px",
borderRadius:"20px",
fontWeight:"bold"
}}
>
{order.status}
</span>

<select
value={order.status}
onChange={(e)=>
handleStatusUpdate(
order._id,
e.target.value
)
}
style={{
padding:"8px",
borderRadius:"6px"
}}
>

<option value="Pending">Pending</option>
<option value="Processing">Processing</option>
<option value="Shipped">Shipped</option>
<option value="Delivered">Delivered</option>
<option value="Cancelled">Cancelled</option>

</select>

</div>

            <p>
               Total: ₹{order.totalAmount || order.total}
            </p>


            <h4
style={{
marginTop:"20px",
borderBottom:"1px solid #ddd",
paddingBottom:"8px"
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