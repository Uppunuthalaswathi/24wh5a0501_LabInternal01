const express=require("express");
const route=new Router();
const enrollcontroller=require("./controllers/enrollcontroller.js");
route.get("/",enrollcontroller.etenroll);
module.exports=route;
