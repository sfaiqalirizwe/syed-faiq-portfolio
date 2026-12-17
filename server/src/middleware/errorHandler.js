module.exports=(err,req,res,next)=>{
 console.error(err.message)
 const status=err.statusCode||500
 res.status(status).json({success:false,message:status===500?'Something went wrong':err.message})
}
