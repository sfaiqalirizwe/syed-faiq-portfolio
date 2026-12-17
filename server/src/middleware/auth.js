const jwt=require('jsonwebtoken')
const User=require('../models/User')
module.exports=async(req,res,next)=>{
 try{
  const token=req.cookies?.token
  if(!token)return res.status(401).json({success:false,message:'Authentication required'})
  const decoded=jwt.verify(token,process.env.JWT_SECRET)
  const user=await User.findById(decoded.id).select('_id name email role')
  if(!user)return res.status(401).json({success:false,message:'Invalid session'})
  req.user=user;next()
 }catch(e){return res.status(401).json({success:false,message:'Invalid or expired session'})}
}
