import { useEffect, useState } from "react";
import { getAllOrders,updateOrderStatus } from "../../services/orderService";

function AdminOrders() {

  const [orders, setOrders] = useState<any[]>([]);


  useEffect(() => {

  const fetchOrders = async () => {

    try {

      const data = await getAllOrders();

        console.log("Admin Orders Response:", data);

        setOrders(data.orders);
        
    } catch(error) {

      console.log(error);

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


  return (

    <div style={{ padding: "20px" }}>

      <h1>Manage Orders</h1>

      <hr />

      {
        orders.length === 0 ? (

          <p>No orders found</p>

        ) : (

          orders.map((order:any) => (

            <div
              key={order._id}
              style={{
                border:"1px solid gray",
                padding:"10px",
                marginBottom:"10px"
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

            <p>
            Status:
            </p>

            <select
            value={order.status}
            onChange={(e) =>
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
                Total: ₹{order.totalAmount}
            </p>


            <h4>Products</h4>

            {
            order.items.map((item:any) => (

            <div key={item._id}>

            <p>
                Product: {item.product?.name || "Product removed"}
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