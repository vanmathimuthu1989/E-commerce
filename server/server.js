import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();

connectDB();


const app = express();


// __dirname replacement for ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 5000;


app.use(cors());

app.use(express.json());


// Upload folder
app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);


// Routes
app.use("/api/users", userRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/dashboard", dashboardRoutes);


// Test API
app.get("/test", (req, res) => {
  res.send("API Working");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});