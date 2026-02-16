const express=require("express");
const studentenroll= require("./route/enrollroute");
const { mongo } = require("mongoose");
const app=express();
app.use(express.json());
const connect=("mongodb://127.0.0.1:27017/studentDB");

