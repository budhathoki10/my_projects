const mongoose= require("mongoose")
const datas= mongoose.Schema({
    itemsName:{
        type:String
    },
    description:{
        type:String,
        require:true
    },
    vendors:[
      {
          vendorsName:{
            type:String
        },
        price:{
            type:Number
        }
      }
    ],

})

const  itemsSchema= mongoose.model("items",datas)
module.exports= itemsSchema