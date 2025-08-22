
const list=require("../models/lists.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });




module.exports.index=async (req,res)=>{
    await list.find({})
    .then((data)=>{
        res.render("alldata.ejs",{data});
    })
}

module.exports.renderNewFrom = (req,res)=>{
        res.render("new.ejs");    
};

module.exports.details=async (req,res)=>{
    const {id}=req.params;
  
   let data =  await list.findById(id).populate({path:"reviews",populate:{ path:"author" },}).populate("owner");

   if(!data){
        req.flash("error","Data not found");
        return res.redirect("/lists");
   }
    
      res.render("details.ejs",{data});

}

module.exports.createList=async (req,res,next)=>{

  let response= await geocodingClient.forwardGeocode({
  query: req.body.data.location,
  limit: 1
})
  .send();

  
  

    const data=new list(req.body.data);
    data.geometry=response.body.features[0].geometry;
    if(req.file){
        let filename=req.file.filename;
    let url=req.file.path;
    console.log ("filename url:",filename ,"..",url);
    data.owner=req.user.id;
    data.image={filename,url};
    
    }
    console.log("data:",data);
    
    let savedList=await data.save().then(()=>{
        console.log("Data saved successfully");
         req.flash('success',"data added successfully");
    })
   console.log("saved list",savedList);
    res.redirect("/lists");
}

module.exports.renderEditFrom=async (req,res)=>{
    const {id}=req.params;
    const data=await list.findById(id);
    let originalimage=data.image.url;
    originalimage=originalimage.replace("/upload","/upload/h_300,w_250");

    res.render("edit.ejs",{data,originalimage});
}

module.exports.updateList=async (req,res)=>{
    const {id}=req.params;
    let listdata=await list.findByIdAndUpdate(id,req.body.data).then(()=>{
        console.log("Data updated successfully");     
    })
        console.log("listdata.",listdata);
    listdata=await list.findById(id);
    console.log("find listdata.",listdata);
    if(typeof req.file !== "undefined"){
         let filename=req.file.filename;
        let url=req.file.path;
        
        listdata.image={filename,url};
        listdata.save();
                console.log(" after change listdata.",listdata);

    }
   

        req.flash("success","Data updated successfully");

    res.redirect(`/lists/${id}`);
}

module.exports.destroyList=async (req,res)=>{
    const {id}=req.params;
    await list.findByIdAndDelete(id).then((result)=>{
        console.log(result);
    })
    req.flash("success","Data deleted ");
    res.redirect("/lists");
}

