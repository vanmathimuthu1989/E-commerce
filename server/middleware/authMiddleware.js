import jwt from "jsonwebtoken";
import User from "../models/User.js";   


const protect = async (req, res, next) => {

    try {

        const token = req.headers.authorization;


        if (!token) {

            return res.status(401).json({
                message: "No Token Provided"
            });

        }


        const tokenValue = token.split(" ")[1];


        const decoded = jwt.verify(
            tokenValue,
            process.env.JWT_SECRET
        );


        // Get user from database
        const user = await User.findById(decoded.id)
                               .select("-password");


        if(!user){

            return res.status(401).json({
                message:"User not found"
            });

        }


        // Store complete user
        req.user = user;


        next();


    } catch(error) {

        res.status(401).json({
            message:"Invalid Token"
        });

    }

};

const admin = (req, res, next) => {

  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Admin access denied"
    });
  }

};

export{ protect, admin };