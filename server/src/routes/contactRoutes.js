const router=require('express').Router()
const {rateLimit}=require('express-rate-limit')
const controller=require('../controllers/contactController')
const limiter=rateLimit({windowMs:15*60*1000,limit:5,standardHeaders:'draft-8',legacyHeaders:false,message:{success:false,message:'Too many messages. Please try again later.'}})
router.post('/',limiter,controller.create)
module.exports=router
