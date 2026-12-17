const mongoose=require('mongoose')
const schema=new mongoose.Schema({title:{type:String,required:true},slug:{type:String,required:true,unique:true},excerpt:String,content:String,category:String,published:{type:Boolean,default:false},publishedAt:Date},{timestamps:true})
module.exports=mongoose.model('Blog',schema)
