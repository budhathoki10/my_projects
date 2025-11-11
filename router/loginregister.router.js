const {register,login} = require("../Authentication/loginSignup.Authentication")
const express= require("express")
const router= express.Router()

router.post("/user/register",register)
router.post("/user/login",login)


module.exports= router
