const router=require('express').Router(),c=require('../controllers/authController'),auth=require('../middleware/auth')
const {rateLimit}=require('express-rate-limit')
const limiter=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-8',legacyHeaders:false})
router.post('/login',limiter,c.login);router.post('/logout',c.logout);router.get('/me',auth,c.me)
module.exports=router
