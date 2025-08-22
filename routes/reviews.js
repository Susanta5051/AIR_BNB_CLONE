const express=require("express");
const router = express.Router({mergeParams: true });
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Review = require("../models/reviews.js");
const validSchema =require("../schema.js");
const list=require("../models/lists.js");
const { reviewSchema }=require("../schema.js");
const {isLoggedIn,isReviewAuthor}=require("../middlewares");
const reviewController=require("../controllers/reviews.js");


const validateReview=(req,res,next)=>{
      let {error}=reviewSchema.validate(req.body);
      
   if(error){
    
    throw new ExpressError(400,errMsg);
   }
    else{
     next();
    }
}



router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));


router.delete("/:reviewID",isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;