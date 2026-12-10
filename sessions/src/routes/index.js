const express =require("express");

const userRouter=require("../modules/auth/auth.routes");


const router= express.Router();


router.use('/auth',userRouter);




module.exports=router;


