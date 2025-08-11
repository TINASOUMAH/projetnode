const express=require("express")
require("dotenv").config({path:".env"})
const {db}=require("./data/db")
const app=express();


db();
const PORT = process.env.PORT 

app.listen(process.env.PORT,()=>{
    console.log("le server est lancé ", PORT);
})