export const admin = (req,res,next)=>{

 console.log("Logged User:", req.user);


 if(req.user && req.user.role === "admin"){
    next();
 }
 else{
    res.status(403).json({
      message:"Admin access denied"
    });
 }

};