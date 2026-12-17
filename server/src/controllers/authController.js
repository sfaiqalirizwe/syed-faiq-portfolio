const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')
const User=require('../models/User')
const asyncHandler=require('../utils/asyncHandler')
const cookieOptions=()=>({httpOnly:true,secure:process.env.COOKIE_SECURE==='true',sameSite:process.env.NODE_ENV==='production'?'none':'lax',path:'/',maxAge:7*24*60*60*1000})
exports.login=asyncHandler(async(req,res)=>{
 const {email,password}=req.body||{}
 if(!email||!password)return res.status(400).json({success:false,message:'Email and password are required'})
 const user=await User.findOne({email:email.toLowerCase()}).select('+password')
 if(!user||!(await bcrypt.compare(password,user.password)))return res.status(401).json({success:false,message:'Invalid credentials'})
 const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'})
 res.cookie('token',token,cookieOptions())
 res.json({success:true,data:{id:user._id,email:user.email,name:user.name}})
})
exports.logout=(req,res)=>{res.clearCookie('token',{httpOnly:true,secure:process.env.COOKIE_SECURE==='true',sameSite:process.env.NODE_ENV==='production'?'none':'lax',path:'/'});res.json({success:true,message:'Logged out'})}
exports.me=(req,res)=>res.json({success:true,data:req.user})
