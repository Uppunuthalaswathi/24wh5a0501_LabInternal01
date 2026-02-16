const  mongoose=require("mongoose");
const enrollschema=new mongoose.Schema({
    enrollment:{
        courseId:String
    }
});
module.exports=mongoose.module("Student",enrollschema);