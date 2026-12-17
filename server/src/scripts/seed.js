require('dotenv').config()
const mongoose=require('mongoose')
const bcrypt=require('bcryptjs')
const User=require('../models/User')
const Project=require('../models/Project')
const Testimonial=require('../models/Testimonial')
const Blog=require('../models/Blog')
async function seed(){
 if(!process.env.MONGO_URI)throw new Error('MONGO_URI is required')
 await mongoose.connect(process.env.MONGO_URI)
 const email=(process.env.ADMIN_EMAIL||'admin@example.com').toLowerCase()
 const password=process.env.ADMIN_PASSWORD
 if(!password||password.length<12)throw new Error('Set ADMIN_PASSWORD to at least 12 characters in .env')
 const existing=await User.findOne({email})
 if(!existing){await User.create({name:'Portfolio Admin',email,password:await bcrypt.hash(password,12)});console.log('Admin user created')}
 else console.log('Admin user already exists; unchanged')
 if(await Project.countDocuments()===0){
  await Project.insertMany([
   {title:'Full LMS System',category:'Full Stack',description:'Role-based learning platform with course management and connected payments.',stack:['React','Node.js','MongoDB','Stripe'],features:['Student, trainer and admin roles','Course management','Stripe Connect payment flow'],featured:true},
   {title:'AI Code Review App',category:'Full Stack',description:'Full-stack code review workspace with AI feedback.',stack:['React','Express','Groq API']},
   {title:'Banking System API',category:'API',description:'Authenticated account management REST API.',stack:['Node.js','Express','MongoDB','JWT']}
  ]);console.log('Sample projects inserted')
 }
 if(await Testimonial.countDocuments()===0)await Testimonial.create({name:'Replace with real client',role:'Placeholder — not a real endorsement',quote:'Add genuine client feedback here after receiving permission.',initials:'RC',visible:true})
 if(await Blog.countDocuments()===0)await Blog.create({title:'How I structure a Node.js REST API',slug:'nodejs-rest-api-structure',excerpt:'A practical guide to organizing routes and controllers.',content:'Write your article here.',category:'Backend',published:false})
 await mongoose.disconnect()
}
seed().catch(err=>{console.error(err.message);process.exit(1)})
