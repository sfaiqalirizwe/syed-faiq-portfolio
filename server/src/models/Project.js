const mongoose = require('mongoose')
const schema = new mongoose.Schema({
 title:{type:String,required:true,trim:true}, category:{type:String,default:'Full Stack'},
 description:{type:String,default:''}, problem:{type:String,default:''}, solution:{type:String,default:''},
 features:[String], stack:[String], image:{type:String,default:''}, demo:{type:String,default:''},
 github:{type:String,default:''}, featured:{type:Boolean,default:false}
},{timestamps:true})
module.exports=mongoose.model('Project',schema)
