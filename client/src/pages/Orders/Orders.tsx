import { useEffect, useState } from "react";
import { getMyOrders } from "../../services/orderService";

function Orders() {

   console.log("Orders page loaded");

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {

    const fetchOrders = async () => {

      try {

        const data = await getMyOrders();

        console.log(JSON.stringify(data, null, 2));

        setOrders(data.orders);

      } catch (error) {

        console.log(error);

      }

    };

    fetchOrders();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>My Orders</h1>

      {orders.length === 0 ? (

        <p>No orders found.</p>

      ) : (

        orders.map((order: any) => (

          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "8px"
            }}
          >

            <h3>Order ID: {order._id}</h3>

            <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>

            <p>Status: {order.status}</p>

            <p>Total: ₹{order.totalAmount}</p>

            <h4>Products</h4>

            {order.items.map((item: any) => (

            <div
            key={item._id}
            style={{
            marginLeft: "20px",
            marginBottom: "10px"
            }}
            >

            <p><strong>{item.product?.name || "Product removed"}</strong></p>

            <p>Quantity: {item.quantity}</p>

            <p>Price: ₹{item.product?.price || 0}</p>

              </div>

          ))}

          </div>

        ))

      )}

    </div>

  );

}

export default Orders;