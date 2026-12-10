const User = require("../user/user.model");
const bcrypt = require("bcrypt");

const signupService = async ({ fullname, email, password }) => {

    // 1. Check if user already exists
    const existingUser = await User.findOne({ email}) ;

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create a new user
    const user = await User.create({
        fullname,
        email,
        password: hashedPassword
    });

    // 4. Return safe user information
    return {
        id: user._id,
        fullname: user.fullname,
        email: user.email
    };
};


const loginService=async({email,password})=>{
  

     const user= await User.findOne({email}).select("+password");
      if(!user){
     const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

  const isMatch= await bcrypt.compare(password,user.password);
  if(!isMatch){
   const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }
   return {
        id: user._id,
         fullname: user.fullname,
        email: user.email
    };

 
   }


const getProfileService=async({userId})=>{

     const user= await User.findById(userId);

      if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

  return {
        id: user._id,
         fullname: user.fullname,
        email: user.email,
        createdAt: user.createdAt
    };



}   


module.exports = { signupService,loginService,getProfileService };
