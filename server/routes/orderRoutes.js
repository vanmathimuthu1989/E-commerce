console.log("orderRoutes.js loaded");
import express from "express";


import { protect,admin } from "../middleware/authMiddleware.js";
import {
    placeOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/", protect, getMyOrders);
router.get("/admin", protect, getAllOrders);

router.put("/:id/status", protect, admin, updateOrderStatus);
router.get("/:id", protect, getOrderById);

export default router;