const express=require("express");
const enroll=require("./models/enrollschema.js");
exports.getenroll=async(req,res)=>{
    const tno=await enroll.find();
    res.json(tno);
}
