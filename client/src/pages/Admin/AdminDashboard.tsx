import { Link } from "react-router-dom";

function AdminDashboard() {

  return (

    <div style={{ padding: "20px" }}>

      <h1>Admin Dashboard</h1>

      <hr />

      <div>

        <Link to="/admin/products">
          <button>Manage Products</button>
        </Link>

      </div>

      <br />

      <div>

        <Link to="/admin/orders">
          <button>Manage Orders</button>
        </Link>

      </div>

    </div>

  );

}

export default AdminDashboard;