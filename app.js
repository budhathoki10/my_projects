const express= require('express')
const app= express()
const mongoose= require("mongoose")
require("dotenv").config()
const router= require("./router/loginregister.router")
const CRUDrouter=require("./router/CRUD_router") 
const cookieParser = require('cookie-parser');
app.use(express.json());
app.use(cookieParser())
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("sucessfully connected to mongodb")
})
app.use("/api",router)
app.use("/api",CRUDrouter)


app.use((req,res)=>{
    return res.status(500).json({message:"Invalid route, provide a proper route"})
})
app.listen(process.env.PORT, ()=>{
    console.log("server connected")
})