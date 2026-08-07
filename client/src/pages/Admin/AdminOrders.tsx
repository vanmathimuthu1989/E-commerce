import { useEffect, useState } from "react";
import { getAllOrders,updateOrderStatus } from "../../services/orderService";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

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

const exportOrdersPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(18);

  doc.text("SmartShop - Orders Report", 14, 20);

  const tableData = orders.map((order: any) => [

    order._id,

    order.user?.name || "User",

    order.user?.email || "",

    order.status,

    `₹${order.totalAmount || order.total}`

  ]);

 autoTable(doc, {
  head: [["Order ID", "Customer", "Email", "Status", "Total"]],
  body: tableData,

  startY: 30,

  tableWidth: "auto",

  styles: {
    overflow: "linebreak",
    cellPadding: 3,
    fontSize: 10,
  },

  columnStyles: {
    0: { cellWidth: 40 },
    1: { cellWidth: 30 },
    2: { cellWidth: 55 },
    3: { cellWidth: 28 },
    4: {
      cellWidth: 30,
      halign: "right",
    },
  },
});

  doc.save("OrdersReport.pdf");

};


  return (

<div
  className="theme-page"
  style={{
    padding: "20px",
  }}
>

  <AdminNavbar />

  <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
  }}
>

  <h1>Manage Orders</h1>

  <button
    onClick={exportOrdersPDF}
    style={{
      padding: "10px 20px",
      background: "#d32f2f",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    📄 Export PDF
  </button>

</div>

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    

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
className="theme-card"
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
               Rs.{order.totalAmount || order.total}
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