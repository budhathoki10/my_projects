const express= require("express")
const auth = require("../Middleware/middleware")
const {createItem,getAllItems, getItemById,updateItem,deleteItem,addVendor,updateVendor,deleteVendor}= require("../CRUD/items.CRUD")
const CRUDrouter= express.Router()

CRUDrouter.post("/crud/create", auth,createItem)
CRUDrouter.get("/crud/getallitems", auth,getAllItems)
CRUDrouter.get("/crud/getItemById/:id",auth, getItemById)
CRUDrouter.put("/crud/updateItem/:id",auth, updateItem)
CRUDrouter.delete("/crud/deleteItem/:id",auth, deleteItem)


CRUDrouter.post("/crud/addVendor/:id", auth,addVendor)
CRUDrouter.put("/crud/updateVendor/:id", auth,updateVendor)
CRUDrouter.delete("/crud/deleteVendor/:id",auth, deleteVendor)


module.exports= CRUDrouter
