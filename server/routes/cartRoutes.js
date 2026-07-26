console.log("cartRoutes.js loaded");
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    addToCart,getCart,updateCartQuantity,removeFromCart,clearCart   
} = require("../controllers/cartController");


router.post("/", protect, addToCart);
router.get("/", protect, getCart);
router.put("/:productId", protect, updateCartQuantity);
router.delete("/:productId", protect, removeFromCart);
router.delete("/", protect, clearCart);



module.exports = router;