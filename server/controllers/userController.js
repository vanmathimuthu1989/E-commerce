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
        console.log("Email entered:", email);
        console.log("Password entered:", password);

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
        console.log("Password match:", isMatch);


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

export const getUsers = async(req,res)=>{

    const users = await User.find()
    .select("-password");


    res.json({
        users
    });

};



export const deleteUser = async(req,res)=>{

    await User.findByIdAndDelete(
        req.params.id
    );


    res.json({
        message:"User deleted"
    });

};


const updateProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id);

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    user.name = req.body.name || user.name;

    user.email = req.body.email || user.email;

    if (req.body.password) {

  const salt = await bcrypt.genSalt(10);

  user.password = await bcrypt.hash(
    req.body.password,
    salt
  );

}

    await user.save();

    res.json({

      message: "Profile updated successfully",

      _id: user._id,

      name: user.name,

      email: user.email,

      role: user.role

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

export{
    registerUser,
    loginUser,
    getProfile,
    updateProfile
};