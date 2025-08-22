const express=require("express");
const router=express.Router();
const wrapAsync =require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listSchema } = require("../schema.js");
const User=require("../models/user.js");
const passport=require ("passport");
const { saveRedirectUrl } = require("../middlewares");
const userController =require("../controllers/user.js");


router
    .route("/user/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));

router
    .route("/user/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl,
        passport.authenticate("local",{
        failureRedirect:"/user/login",
        failureFlash:true
    }) ,wrapAsync(userController.login));

router.get("/user/logout",userController.logout);



module.exports=router;