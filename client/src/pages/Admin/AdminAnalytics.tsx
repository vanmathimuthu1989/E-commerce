import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";
import { useEffect, useState } from "react";
import AdminNavbar from "../../components/layout/AdminNavbar";
import { getProducts } from "../../services/productService";
import { getAllOrders } from "../../services/orderService";
import { getAllUsers } from "../../services/userService";


ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function AdminAnalytics() {

  const [totalProducts, setTotalProducts] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [deliveredOrders, setDeliveredOrders] = useState(0);
  const [cancelledOrders, setCancelledOrders] = useState(0);
  const [averageOrderValue, setAverageOrderValue] = useState(0);
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const products = await getProducts();
        setTotalProducts(products.length);

        const lowStock = products.filter(
        (product: any) => product.stock <= 5
        );

        setLowStockProducts(lowStock);

        const users = await getAllUsers();
        setTotalUsers(users.users.length);

        const orders = await getAllOrders();
        setTotalOrders(orders.orders.length);

        const latestOrders = [...orders.orders]
        .sort(
        (a: any, b: any) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

        setRecentOrders(latestOrders);

        const revenue = orders.orders.reduce(
          (sum: number, order: any) =>
            sum + (order.totalAmount || order.total || 0),
          0
        );

        setTotalRevenue(revenue);

        const pending = orders.orders.filter(
  (order: any) => order.status === "Pending"
).length;

const delivered = orders.orders.filter(
  (order: any) => order.status === "Delivered"
).length;

const cancelled = orders.orders.filter(
  (order: any) => order.status === "Cancelled"
).length;

setPendingOrders(pending);

setDeliveredOrders(delivered);

setCancelledOrders(cancelled);

const average =
  orders.orders.length > 0
    ? revenue / orders.orders.length
    : 0;

setAverageOrderValue(Math.round(average));

      } catch (error) {

        console.log(error);

      }

    };

    fetchAnalytics();

  }, []);

  const barData = {
  labels: ["Products", "Users", "Orders"],
  datasets: [
    {
      label: "Store Statistics",
      data: [totalProducts, totalUsers, totalOrders],
      backgroundColor: [
        "#1976d2",
        "#4caf50",
        "#ff9800",
      ],
    },
  ],
};

const revenueData = {
  labels: ["Revenue", "Remaining"],
  datasets: [
    {
      data: [totalRevenue, Math.max(100000 - totalRevenue, 0)],
      backgroundColor: ["#9c27b0", "#eeeeee"],
    },
  ],
};

  return (

  <div
    style={{
      padding: "30px",
      background: "var(--bg-color)",
      minHeight: "100vh",
      width: "100%",
      boxSizing: "border-box",
    }}
  >

    <AdminNavbar />

    <h1
      style={{
        marginTop: "20px",
        marginBottom: "25px",
      }}
    >
      📊 Analytics Dashboard
    </h1>

    {/* Statistics Cards */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px",
      }}
    >

      <div style={cardStyle("#1976d2")}>
        <h1>{totalProducts}</h1>
        <h3>Total Products</h3>
        <p>Products available in store</p>
      </div>

      <div
  style={{
    marginTop: "40px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  }}
>

  <h2 style={{ color: "#f44336" }}>
    ⚠ Low Stock Products
  </h2>

  <hr />

  {
    lowStockProducts.length === 0 ? (

      <p
        style={{
          color: "green",
          fontWeight: "bold",
        }}
      >
        ✅ All products have sufficient stock.
      </p>

    ) : (

      lowStockProducts.map((product: any) => (

        <div
          key={product._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderBottom: "1px solid #eee",
          }}
        >

          <div>

            <strong>{product.name}</strong>

            <br />

            <small>
              Category: {product.category}
            </small>

          </div>

          <span
            style={{
              background: "#f44336",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: "20px",
              fontWeight: "bold",
            }}
          >
            Stock: {product.stock}
          </span>

        </div>

      ))

    )
  }


</div>


<div
  className = "theme-card"
  style={{
    marginTop: "40px",
    background: "var(--card-bg)",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  }}
>

  <h2>🛒 Recent Orders</h2>

  <hr />

  {
    recentOrders.length === 0 ? (

      <p>No recent orders found.</p>

    ) : (

      recentOrders.map((order: any) => (

        <div
          key={order._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderBottom: "1px solid #eee",
          }}
        >

          <div>

            <strong>
              {order.user?.name || "User"}
            </strong>

            <br />

            <small>
              {new Date(order.createdAt).toLocaleDateString()}
            </small>

          </div>

          <div>

            <span
              style={{
                background:
                  order.status === "Delivered"
                    ? "#4caf50"
                    : order.status === "Pending"
                    ? "#ff9800"
                    : order.status === "Cancelled"
                    ? "#f44336"
                    : "#2196f3",
                color: "#fff",
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "14px",
              }}
            >
              {order.status}
            </span>

          </div>

          <strong>
            Rs. {order.totalAmount || order.total}
          </strong>

        </div>

      ))

    )
  }

</div>

      <div style={cardStyle("#4caf50")}>
        <h1>{totalUsers}</h1>
        <h3>Total Users</h3>
        <p>Registered customers</p>
      </div>

      <div style={cardStyle("#ff9800")}>
        <h1>{totalOrders}</h1>
        <h3>Total Orders</h3>
        <p>Orders received</p>
      </div>

      <div style={cardStyle("#9c27b0")}>
        <h1>₹{totalRevenue}</h1>
        <h3>Total Revenue</h3>
        <p>Total sales amount</p>
      </div>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px",
    marginTop: "25px",
  }}
>

  <div style={cardStyle("#009688")}>
    <h2>₹{averageOrderValue}</h2>
    <p>Average Order Value</p>
  </div>

  <div style={cardStyle("#4caf50")}>
    <h2>{deliveredOrders}</h2>
    <p>Delivered Orders</p>
  </div>

  <div style={cardStyle("#ff9800")}>
    <h2>{pendingOrders}</h2>
    <p>Pending Orders</p>
  </div>

  <div style={cardStyle("#f44336")}>
    <h2>{cancelledOrders}</h2>
    <p>Cancelled Orders</p>
  </div>

</div>

    </div>

    {/* Recent Activity Section */}

    {/* Store Summary */}

<section
  style={{
    width: "100%",
    marginTop: "50px",
  }}
>
  <hr
    style={{
      width: "100%",
      border: "none",
      borderTop: "2px solid #ddd",
      marginBottom: "30px",
    }}
  />

  <h2
    style={{
      marginBottom: "25px",
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
    }}
  >
    📊 Store Summary
  </h2>

  <div
    style={{
      width: "100%",
      background: "#ffffff",
      borderRadius: "12px",
      padding: "25px",
      boxSizing: "border-box",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    }}
  >

    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >

      <tbody>

        <tr>
          <td style={summaryTitle}>📦 Total Products</td>
          <td style={summaryValue}>{totalProducts}</td>
        </tr>

        <tr>
          <td style={summaryTitle}>👥 Registered Users</td>
          <td style={summaryValue}>{totalUsers}</td>
        </tr>

        <tr>
          <td style={summaryTitle}>🛒 Total Orders</td>
          <td style={summaryValue}>{totalOrders}</td>
        </tr>

        <tr>
          <td style={summaryTitle}>💰 Total Revenue</td>
          <td style={summaryValue}>₹{totalRevenue}</td>
        </tr>

        <tr>
          <td style={summaryTitle}>📈 Average Revenue / Order</td>
          <td style={summaryValue}>
            ₹
            {totalOrders > 0
              ? (totalRevenue / totalOrders).toFixed(2)
              : "0"}
          </td>
        </tr>

      </tbody>

    </table>

  </div>

</section>
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
    marginTop: "40px",
  }}
>
  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    }}
  >
    <h2>Store Statistics</h2>
    <Bar data={barData} />
  </div>

  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    }}
  >
    <h2>Revenue Overview</h2>
    <Doughnut data={revenueData} />
  </div>

  
</div>

  </div>

);

}

const cardStyle = (color: string) => ({
  background: color,
  color: "white",
  padding: "30px",
  borderRadius: "15px",
  textAlign: "center" as const,
  boxShadow: "0 5px 15px rgba(0,0,0,0.15)"
});

const summaryTitle = {
  padding: "15px",
  fontWeight: "bold",
  borderBottom: "1px solid #eee",
  color: "#555",
};

const summaryValue = {
  padding: "15px",
  textAlign: "right" as const,
  borderBottom: "1px solid #eee",
  fontWeight: "bold",
  color: "#1976d2",
};
export default AdminAnalytics;