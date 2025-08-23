    require("dotenv").config();

if(process.env.NODE_ENV != "production"){
    console.log(process.env.CLOUD_NAME);
    
}

const dbUrl=process.env.ATLASDB_URL;
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const list=require("./models/lists.js");
// const { data }=require("./alldata.js");
const alldata = require("./alldata.js");
const methodOverride=require("method-override");
const ejsMate=require('ejs-mate');
// const validSchema =require("./schema.js");
// const Review = require("./models/reviews.js");
const session = require("express-session");
const MongoStore=require("connect-mongo");
const flash=require("connect-flash");



const { log } = require("console");
const listsRouter=require("./routes/lists.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter= require("./routes/user.js");

const passport= require("passport");
const strategy=require("passport-local");
const User=require("./models/user.js");
const { redirect } = require("statuses");



app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.set("includes",path.join(__dirname,"/views/includes"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")));

const store= MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*3600,
});
store.on("error",()=>{
    console.log("Error occured at session store",err);
})
const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
}
app.use(session(
   sessionOptions
));


app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new strategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// const mongo_url="mongodb://127.0.0.1:27017/wonderlust";

main()
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err);
})



async function main(){
    await mongoose.connect(dbUrl);
}

// const data=new list({
//     title:"High towers",
//     description:"A beautiful place to visit",
//     image:"https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0",
// })
// data.save()
// .then (()=>{
//     console.log("Data saved successfully");
// })



// list.insertMany(data);



app.use((req,res,next)=>{
    res.locals.successMsg=req.flash("success");
    res.locals.errorMsg=req.flash("error");
    res.locals.currUser=req.user;
    next();
})

// app.get("/",(req,res)=>{
//     res.render("home.ejs");
// })
// app.get("/demo",async (req,res)=>{
//     let fakeuser=new User(
//         {email:"dem",
//         username:"Sosanta"
//     })

//     let resisterUser=await User.register(fakeuser,"1234");
//     res.send(resisterUser);
// })



app.use("/lists",listsRouter);
app.use("/lists/:id/reviews",reviewsRouter);
app.use("/",userRouter);





app.all( /.*/,(req,res,next)=>{
    console.log("The missing request path",req.path);
    req.flash("error","Page not found");
    res.redirect("/lists");
    next( new ExpressError(404,"Page not found") );
})

// app.use((err,req,res,next)=>{
//     let {statusCode=500,message="Something went wrong"}=err;
//     console.log(err.message);
//     // res.status(statusCode).send(message);
//     res.status(statusCode).render("error.ejs",{err}); 
// })

app.listen(3000,()=>{
    console.log("App is listening on port 3000");
})

