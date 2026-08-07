import AdminNavbar from "../../components/layout/AdminNavbar";

function AdminProfile() {

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (

    <div
      className="theme-page"
      style={{
        padding: "30px",
        minHeight: "100vh",
      }}
    >

      <AdminNavbar />

      <h1>👤 Admin Profile</h1>

      <div
        className="theme-card"
        style={{
          maxWidth: "500px",
          margin: "40px auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,.1)",
          textAlign: "center",
        }}
      >

        <img
          src="https://ui-avatars.com/api/?name=Admin&background=1976d2&color=fff"
          alt="Admin"
          style={{
            width: "120px",
            borderRadius: "50%",
            marginBottom: "20px",
          }}
        />

        <h2>{user.name}</h2>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Role:</strong>{" "}
          {user.role === "admin" ? "Administrator" : "User"}
        </p>

      </div>

    </div>

  );

}

export default AdminProfile;