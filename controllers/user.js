const User=require("../models/user.js");

module.exports.renderSignupForm=(req,res)=>{
    res.render("user.ejs");
};

module.exports.signup =async(req,res) => {
    try{
        let {username:name,email:mail,password:pass}=req.body;

    const newuser=User({ email:mail , username:name });
    let reguser=await User.register(newuser,pass);
    console.log(reguser);
    req.login(reguser,(err)=>{
        if(err)return next(err);
        req.flash("success","User registered");
        res.redirect("/lists");
    })
    
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/user/signup");
    }
}

module.exports.renderLoginForm=(req,res)=>{
    res.render("login.ejs");
}

module.exports.login=async(req,res)=>{
    req.flash("success","Logged in successfully");
    if(res.locals.redirectUrl){
        console.log(res.locals.redirectUrl);
        return res.redirect(res.locals.redirectUrl);
    }
    res.redirect("/lists");    
}

module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
        next(err);
        }
        else{
        req.flash("success","Logged out successfully!");
        res.redirect("/lists");
        }
    });
}