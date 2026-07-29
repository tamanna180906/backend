require("node:dns").setServers(["1.1.1.1","8.8.8.8"])
const express=require("express")
const mongoose=require("mongoose")
require('dotenv').config()
const dbConnection = require("./config/dbConnection")
const app=express()
app.use(express.json())


dbConnection()


app.get("/",(req,res)=>{
    res.send("hello developer");
    
})



app.listen(8080,()=>{
    console.log("server is runing");  
})





// mongodb+srv://backend2601:projecttow@cluster0.2fdaen9.mongodb.net/backend2601?appName=Cluster0


