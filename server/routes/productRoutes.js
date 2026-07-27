import express from "express";

import upload from "../middleware/uploadMiddleware.js";
import { protect,admin} from "../middleware/authMiddleware.js";

import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";


const router = express.Router();


router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  addProduct
);


router.put(
  "/:id",
  protect,
  admin,
  updateProduct
);


router.delete(
  "/:id",
  protect,
  admin,
  deleteProduct
);


router.get(
  "/",
  getProducts
);


router.get(
  "/:id",
  getProductById
);


export default router;