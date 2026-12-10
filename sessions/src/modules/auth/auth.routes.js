const express =require("express");
const { signup ,login, getProfile,logout} = require("./auth.controller");
const {userValidation,validateLogin}=require("./auth.validation");
const { isAuthenticated } = require("../../middleware/auth.middleware");

const router= express.Router();



router.post("/signup",userValidation,signup);
router.post("/login",validateLogin,login);
router.get("/profile", isAuthenticated, getProfile);
router.post("/logout", isAuthenticated, logout);


module.exports=router;