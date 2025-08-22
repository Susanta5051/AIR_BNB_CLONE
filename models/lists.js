const mongoose =require("mongoose");

const Schema=mongoose.Schema;

const ListSchema =new Schema({
    title:{
        type :String ,
        required:true,
    },
    description:String,
    image:{
        url:String,
        filename:String,
        
        // set:((v)=>{
        //    v===""? "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0":v[url]; 
        // })
    },
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    geometry:{
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

const List =mongoose.model("List",ListSchema);

module.exports=List;