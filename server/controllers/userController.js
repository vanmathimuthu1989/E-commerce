import User from "../models/User.js";
import bcrypt from "bcryptjs";  


// Register User
const registerUser = async(req,res)=>{

    try{

        const {name,email,password}=req.body;


        // Check existing user

        const existingUser = await User.findOne({email});


        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }


        // Encrypt password

        const hashedPassword = await bcrypt.hash(password,10);



        // Create user

        const user = await User.create({

            name,

            email,

            password:hashedPassword

        });


        res.status(201).json({

            message:"User Registered Successfully",

            user

        });


    }
    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};

import jwt from "jsonwebtoken"; 


// Login User

const loginUser = async(req,res)=>{

    try{

        const {email,password}=req.body;

        // Find user

        const user = await User.findOne({email});


        if(!user){

            return res.status(400).json({
                message:"Invalid Email or Password"
            });

        }


        // Compare password

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );


        if(!isMatch){

            return res.status(400).json({
                message:"Invalid Email or Password"
            });

        }


        // Create JWT Token

        const token = jwt.sign(

            {
                id:user._id,
                role:user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn:"7d"
            }

        );


        res.json({

            message:"Login Successful",

            token,

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
const getProfile = async(req,res)=>{

    res.json({

        message:"Profile Data",

        user:req.user

    });

};

export const getUsers = async (req, res) => {

    // Only admins may list all users
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({ message: "Admin access required" });
    }

    try {
        const users = await User.find().select("-password");
        res.json({ users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};


export const deleteUser = async (req, res) => {
    try {
        // Require authentication (protect middleware should set req.user)
        if (!req.user) {
            return res.status(401).json({ message: "Not authenticated" });
        }

        // Allow if admin or the user deleting their own account
        if (req.user.role !== "admin" && req.user._id.toString() !== req.params.id) {
            return res.status(403).json({ message: "Not authorized to delete this user" });
        }

        const deleted = await User.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};


export{
    registerUser,
    loginUser,
    getProfile     
};