import type { CSSProperties } from "react";
import { useState } from "react";
import { loginUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";


function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await loginUser(formData);

    // Save JWT Token
    localStorage.setItem("token", response.token);

    // Save User Information
    localStorage.setItem(
      "user",
      JSON.stringify(response.user)
    );

    alert("Login Successful");


if(response.user.role === "admin") {

  navigate("/admin/dashboard");

}
else {

  navigate("/");

}

  } catch (error: any) {
    alert(error.response?.data?.message || "Login Failed");
  }
};

const inputStyle: CSSProperties = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
  fontSize: "15px"
};


const buttonStyle: CSSProperties = {
  width: "100%",
  padding: "12px",
  background: "#1976d2",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px"
};


return (
  <div
    style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f5f5",
    }}
  >

    <div
      style={{
        width: "400px",
        padding: "30px",
        background: "white",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
      }}
    >

      <h2
        style={{
          textAlign: "center",
          marginBottom: "25px"
        }}
      >
        Login 🔐
      </h2>


      <form onSubmit={handleSubmit}>


        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />


        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
        />


        <button
          type="submit"
          style={buttonStyle}
        >
          Login
        </button>


      </form>


    </div>


  </div>
);
}


export default Login;