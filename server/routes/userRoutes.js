import express from "express";

import {
    registerUser,
    loginUser,
    getProfile,getUsers,deleteUser,updateProfile
} from "../controllers/userController.js";

import { protect} from "../middleware/authMiddleware.js";


const router = express.Router();



router.post(
    "/register",
    registerUser
);


router.post(
    "/login",
   loginUser
);


router.get(
    "/profile",
    protect,
    getProfile
);

router.get(
"/",
protect,
getUsers
);


router.delete(
"/:id",
protect,
deleteUser
);


router.put(
    "/profile",
    protect,
    updateProfile
);

export default router;