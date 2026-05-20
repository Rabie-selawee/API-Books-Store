const express=require('express');
const router=express.Router();
const {User,validatRegestrUser,validatLoginUser}=require('../models/User');//Auther model
const asyncHandler=require('express-async-handler');//بديل try catch
const bcrypt=require('bcryptjs');

/**
 * @description register new user
 * @requires /api/auth/register
 * @method post
 * @access public
 */




router.post("/register",asyncHandler(async(req,res)=>{
    
const{error} =validatRegestrUser(req.body);
if(error){return res.status(400).json({message:error.details[0].message})}

let user=await User.findOne({email:req.body.email});
if(user){return res.status(400).json({message:"this user already register"})}


const salt=await bcrypt.genSalt(10);
req.body.password=await bcrypt.hash(req.body.password,salt);

const usered=new User({
   email:req.body.email,
   username:req.body.username,
   password:req.body.password
}) 

const result=await usered.save();
//const token=jwt.sign({id:result._id,isAdmin:result.isAdmin},process.env.JWT_SECRET_KEY );
const token=usered.generateToken();
const {password,...other}=result._doc;//👉 يعني “البيانات الأصلية للمستخدم فقط بدون إضافات Mongoose”
res.status(201).json({...other,token}); // 201 >created succecsfully



}));



/**
 * @description register new user
 * @requires /api/auth/register
 * @method post
 * @access public
 */




router.post("/login",asyncHandler(async(req,res)=>{
    
const{error} =validatLoginUser(req.body);
if(error){return res.status(400).json({message:error.details[0].message})}

let user=await User.findOne({email:req.body.email});
if(!user){return res.status(400).json({message:"invalid email "})}

const ispasswordmatch=await bcrypt.compare(req.body.password,user.password);
if(!ispasswordmatch){return res.status(400).json({message:"invalid password "})}


//jwt.sign({payload},secretkey string ,{expiresIn 4d }اختياري)
const token=user.generateToken();
const {password,...other}=user._doc;
res.status(200).json({...other,token}); // 201 >created succecsfully



}));


module.exports=router;