import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import AdminNavbar from "../../components/layout/AdminNavbar";
import { updateProfile } from "../../services/userService";

function AdminSettings() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "light"
  );

  useEffect(() => {

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  setName(user.name || "");

  setEmail(user.email || "");

  const savedTheme =
    localStorage.getItem("theme") || "light";

  setTheme(savedTheme);

  document.body.className =
    savedTheme === "dark"
      ? "dark-theme"
      : "light-theme";

}, []);

const handleThemeChange = (
  selectedTheme: string
) => {

  setTheme(selectedTheme);

  localStorage.setItem(
    "theme",
    selectedTheme
  );

  document.body.className =
    selectedTheme === "dark"
      ? "dark-theme"
      : "light-theme";
};

  const handleSave = async () => {

  try {

    const data = await updateProfile({
      name,
      email,
      password,
    });

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...user,
        name: data.name,
        email: data.email,
        role: data.role,
      })
    );

    setPassword("");

    toast.success("Profile updated successfully");

  } catch (error: any) {

    console.log(error);

    toast.error(
      error.response?.data?.message ||
      "Profile update failed"
    );

  }

};

  return (

    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >

      <AdminNavbar />

      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        ⚙️ Admin Settings
      </h1>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,.1)",
        }}
      >

        <label>

          <strong>Name</strong>

        </label>

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={inputStyle}
        />

        <label>

          <strong>Email</strong>

        </label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <label>

          <strong>New Password</strong>

        </label>

        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={inputStyle}
        />

        <label>

          <strong>Theme</strong>

        </label>

        <div
          style={{
            marginTop: "10px",
            marginBottom: "20px",
          }}
        >

          <label>
  <input
    type="radio"
    value="light"
    checked={theme === "light"}
    onChange={(e) =>
      handleThemeChange(e.target.value)
    }
  />

  ☀️ Light
</label>

    

          <label style={{ marginLeft: "20px" }}>
  <input
    type="radio"
    value="dark"
    checked={theme === "dark"}
    onChange={(e) =>
      handleThemeChange(e.target.value)
    }
  />

  🌙 Dark
</label>
        </div>

        <button
          onClick={handleSave}
          style={{
            width: "100%",
            padding: "12px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Save Changes
        </button>

      </div>

    </div>

  );

}

const inputStyle = {

  width: "100%",

  padding: "10px",

  marginTop: "8px",

  marginBottom: "20px",

  border: "1px solid #ccc",

  borderRadius: "8px",

  fontSize: "15px",

} as const;

export default AdminSettings;