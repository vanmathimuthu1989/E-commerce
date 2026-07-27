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

  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const products = await getProducts();
        setTotalProducts(products.length);

        const users = await getAllUsers();
        setTotalUsers(users.users.length);

        const orders = await getAllOrders();
        setTotalOrders(orders.orders.length);

        const revenue = orders.orders.reduce(
          (sum: number, order: any) =>
            sum + (order.totalAmount || order.total || 0),
          0
        );

        setTotalRevenue(revenue);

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
      background: "#f5f5f5",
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