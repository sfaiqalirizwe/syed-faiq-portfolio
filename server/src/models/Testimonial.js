const mongoose=require('mongoose')
const schema=new mongoose.Schema({name:{type:String,required:true},role:String,quote:{type:String,required:true},initials:String,visible:{type:Boolean,default:true}},{timestamps:true})
module.exports=mongoose.model('Testimonial',schema)
