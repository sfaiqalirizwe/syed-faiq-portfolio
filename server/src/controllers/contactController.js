const {z}=require('zod')
const Message=require('../models/Message')
const asyncHandler=require('../utils/asyncHandler')
const nodemailer=require('nodemailer')
const schema=z.object({
 name:z.string().trim().min(2).max(100),email:z.email(),
 budget:z.string().max(100).optional(),type:z.string().max(100).optional(),
 message:z.string().trim().min(10).max(5000)
})
exports.create=asyncHandler(async(req,res)=>{
 const parsed=schema.safeParse(req.body)
 if(!parsed.success)return res.status(400).json({success:false,message:'Please check your form fields',errors:parsed.error.flatten()})
 const message=await Message.create(parsed.data)
 if(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO){
  try{
   const transporter=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:Number(process.env.SMTP_PORT)===465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}})
   await transporter.sendMail({from:process.env.SMTP_USER,to:process.env.CONTACT_TO,replyTo:message.email,subject:`Portfolio inquiry: ${message.type||'New project'}`,text:`Name: ${message.name}\nEmail: ${message.email}\nBudget: ${message.budget||'Not specified'}\nType: ${message.type||'Not specified'}\n\n${message.message}`})
  }catch(error){console.error('Contact email delivery failed:',error.message)}
 }
 res.status(201).json({success:true,message:'Message received',data:{id:message._id}})
})
