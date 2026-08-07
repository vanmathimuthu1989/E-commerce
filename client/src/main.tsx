import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'react-toastify/dist/ReactToastify.css'; 
import { ToastContainer } from 'react-toastify';
import "./styles/theme.css"; 


const savedTheme =
  localStorage.getItem("theme") || "light";

document.body.className =
  savedTheme === "dark"
    ? "dark-theme"
    : "light-theme";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />

    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      theme="colored"
    />

  </StrictMode>
);
