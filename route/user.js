const express=require('express');
const router=express.Router();
const {User,validatUpdateUser}=require('../models/User');//Auther model
const asyncHandler=require('express-async-handler');//بديل try catch
const bcrypt=require('bcryptjs');
const jwt=require("jsonwebtoken");
const {verifyTokenAndauthorization,verifyTokenAndAdmin}=require("../middleWare/verifyToken")

/**
 * @description update  user by id 
 * @requires /api/User/:id
 * @method put
 * @access private
 */
//verifyTokenAndauthorization هتشتغل اول ثم جواتها هيعمل next req >    وينفذ  
router.put('/:id',verifyTokenAndauthorization,asyncHandler(async(req,res)=>{
  //if(req.user.id!==req.params.id){return res.status(403).json({message:"not allowed "})}//403 forbidden
const{error} =validatUpdateUser(req.body);
if(error){return res.status(400).json({message:error.details[0].message})}

if(req.body.password){
    const salt=await bcrypt.genSalt(10);
req.body.password=await bcrypt.hash(req.body.password,salt);
}
    const updateUser=await User.findByIdAndUpdate(req.params.id,{
        $set:{email:req.body.email
        ,password:req.body.password,username:req.body.username,
    }},{new:true}).select("-password");
if(updateUser){res.status(200).json(updateUser)}
else{res.status(404).json({message:'user not found'})}



}));


/**
 * @description get all  users
 * @requires /api/User
 * @method get
 * @access private(only admin)
 */

// verifyTokenAndAdminقبل التنفيذ بشيك على 
router.get('/',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{
 const users=await User.find().select("-password");
res.status(200).json(users)



}));


/**
 * @description get user by id
 * @requires /api/User/:id
 * @method get
 * @access private(only admin & himself)
 */

// verifyTokenAndauthorization قبل التنفيذ بشيك على 
router.get('/:id',verifyTokenAndauthorization,asyncHandler(async(req,res)=>{
 const user=await User.findById(req.params.id).select("-password");
if(user){res.status(200).json(user)}
else{res.status(404).json({message:"user not found"})}


}));
/**
 * @description delet   user by id
 * @requires /api/User/:id
 * @method delet
 * @access private(only admin && himself)
 */

// verifyTokenAndauthorization قبل التنفيذ بشيك على 
router.delete('/:id',verifyTokenAndauthorization,asyncHandler(async(req,res)=>{
 const user=await User.findById(req.params.id).select("-password");
if(user){ await User.findByIdAndDelete(req.params.id)
    res.status(200).json({message:"user has been deleted"})}
else{res.status(404).json({message:"user not found"})}


}));





module.exports=router;