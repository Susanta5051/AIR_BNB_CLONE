const Review = require("../models/reviews.js");
const list=require("../models/lists.js");



module.exports.createReview=async (req,res,next)=>{
    
    const data= await list.findById(req.params.id);
    const reviewData = new Review(req.body.review);
    reviewData.author=req.user._id;
    console.log(reviewData);
    data.reviews.push(reviewData);
    
    await reviewData.save();
    await data.save().then(()=>{
    console.log("Review added successfully");
    req.flash("success","review added ");
    res.redirect(`/lists/${data._id}`); 
    })
    
}

module.exports.destroyReview=async(req,res,next)=>{
    
    const {id,reviewID}=req.params;
    await list.findByIdAndUpdate(id,{$pull:{ reviews: reviewID }});
   
    await Review.findByIdAndDelete(reviewID).then(()=>{
        console.log("Review deleted successfully");
    })
    req.flash("success","Review deleted ");
    res.redirect(`/lists/${id}`);
}