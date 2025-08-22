const express=require("express");
const router=express.Router();
const wrapAsync =require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listSchema } = require("../schema.js");
const list=require("../AirBNBclone/models/lists.js");
const {isLoggedIn , isOwner}=require("../middlewares.js");
const listControllers = require("../controllers/lists.js");
const multer=require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


router.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})


const validateData=(req,res,next)=>{
    // console.log(req.body);
    // console.log(listSchema);
      let {error}=listSchema.validate(req.body);
      
   if(error){
    let errMsg=error.details.map((el)=>el.message).join(",");
    throw new ExpressError(400,errMsg);
   }
    else{
     next();
    }
}


router.
    route("/")
    .get(wrapAsync(listControllers.index ))
    .post(isLoggedIn,validateData,upload.single('data[image]'), wrapAsync(listControllers.createList));
    
router.get("/new",isLoggedIn, listControllers.renderNewFrom );

router.get("/:id",wrapAsync(listControllers.details));



router
    .route("/:id/edit")
    .get(isLoggedIn,isOwner,wrapAsync(listControllers.renderEditFrom))
    .put(isLoggedIn,isOwner,validateData,upload.single('data[image]'), wrapAsync(listControllers.updateList));



router.get("/:id/delete",isLoggedIn,isOwner,wrapAsync(listControllers.destroyList));

module.exports=router;