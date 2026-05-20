const jwt=require("jsonwebtoken");


function verifyToken(req,res,next){
const token=req.headers.token;
if(token){try{
const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);// object payload id isAdmin
req.user=decoded;
next();


}catch(error){res.status(401).json({message:"invalid token"})}}
else{res.status(401).json({message:"no token provider "})}
}

function verifyTokenAndauthorization(req,res,next){

    verifyToken(req,res,()=>{

         if(req.user.id===req.params.id||req.user.isAdmin){next()} // next>>>oprate update
         else{return res.status(403).json({message:"not allowed "})}
    })

}
function verifyTokenAndAdmin(req, res, next) {

  verifyToken(req, res, () => {
    console.log(req.user.isAdmin)
console.log(req.headers.token)
    if (!req.user) {
      return res.status(401).json({ message: "unauthorized" });
    }

    if (req.user.isAdmin) {
      return next();                                                // get users
    }


    return res.status(403).json({ message: "admin only" });
  });
}


module.exports={verifyToken,verifyTokenAndauthorization,verifyTokenAndAdmin};