console.log("orderRoutes.js loaded");
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const {
    placeOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus
} = require("../controllers/orderController");

router.post("/", protect, placeOrder);
router.get("/", protect, getMyOrders);
router.get("/admin", protect, getAllOrders);

router.put("/:id/status", protect, admin, updateOrderStatus);
router.get("/:id", protect, getOrderById);

module.exports = router;