const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
  name:{type:String,default:'Portfolio Admin',trim:true},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true,select:false},
  role:{type:String,enum:['admin'],default:'admin'}
},{timestamps:true})
module.exports = mongoose.model('User',userSchema)
