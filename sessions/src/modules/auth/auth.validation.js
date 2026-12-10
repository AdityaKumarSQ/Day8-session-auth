const validator=require("validator")



const userValidation=(req,res,next)=>{
const {fullname,email,password}=req.body
  if(!fullname || !email ||!password){
    return  res.status(400).json({
        success:false,
        message :"All field are required"
    })
  }
  
// Email format check
  if (typeof email !== "string" || !validator.isEmail(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }
 
 // Password minimum length check (e.g., 8 characters)
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters long",
    });
  }

  // 4. Normalize email & pass control to next handler
  req.body.email = email.trim().toLowerCase();
  next();
  }


  const validateLogin=(req,res,next)=>{
    const {email,password}=req.body || {}
   if( !email ||!password){
    return  res.status(400).json({
        success:false,
        message :"All field are required"
    })
  }
  if (typeof password !== "string") {
    return res.status(400).json({
        success: false,
        message: "Password must be a string"
    });
}
  // Email format check
  if (typeof email !== "string" || !validator.isEmail(email.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }


  req.body.email = email.trim().toLowerCase();
  next();
  }
  module.exports={userValidation,validateLogin};