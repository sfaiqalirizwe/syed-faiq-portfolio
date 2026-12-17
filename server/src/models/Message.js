const mongoose=require('mongoose')
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxLength:100},email:{type:String,required:true,lowercase:true,trim:true},budget:String,type:String,message:{type:String,required:true,maxLength:5000},read:{type:Boolean,default:false}},{timestamps:true})
module.exports=mongoose.model('Message',schema)
