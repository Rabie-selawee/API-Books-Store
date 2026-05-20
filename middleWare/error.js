const Notfound=(req,res,next)=>{
const error = new Error(`not found_ ${req.originalUrl}`);
res.status(404);
next(error);
}

const handlererror=(error,req,res,next)=>{
const statusCode=res.statusCode===200?500:res.statusCode;
res.status(statusCode).json({message:error.message})}

 module.exports={handlererror,Notfound};