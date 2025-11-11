const mongoose= require("mongoose")
const userdetails= mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const  userSchema= mongoose.model("userdetails",userdetails)
module.exports= userSchema