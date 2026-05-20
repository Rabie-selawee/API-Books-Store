const express=require('express');
const router=express.Router();
const {Auther,validatecreatauther,validateUpdateauther}=require('../models/Auther');//Auther model
const asyncHandler=require('express-async-handler');//بديل try catch
const {verifyTokenAndAdmin}=require("../middleWare/verifyToken")

//http methods /verbs
/**
 * @description send message
 * @requires /api/auther
 * @method get
 * @access public
 */
/*router.get('/',(req,res)=>{
    res.send('hello welcome is express')
});*/
/**
 * @description get all authers
 * @requires /api/auther
 * @method get
 * @access public
 */
router.get('/',asyncHandler(async(req,res)=>{
    const authers=await Auther.find().sort({lastName:-1}).select("lastName -_id");
    res.status(200).json(authers);

}));

/**
 * @description get  authers by id
 * @requires /api/auther/:id
 * @method get
 * @access public
 */
router.get('/:id',asyncHandler(
    async(req,res)=>{
    const auther = await Auther.findById(req.params.id);// url string
    if(auther){res.status(200).json(auther);}
    else{res.status(404).json({messag:'auther not fuond'});}


}));



//2_app.post();    req>> object >body




/**
 * @description create new auter 
 * @requires /api/books
 * @method post
 * @access private(only admin)
 */

router.post('/',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{
    console.log(req.body)
    
const{error} =validatecreatauther(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}

const createAuther=new Auther({
   firstName:req.body.firstName,
   lastName:req.body.lastName,
    
}) 

const result=await createAuther.save();

res.status(201).json(result); // 201 >created succecsfully



}));
/**
 * @description update  authers 
 * @requires /api/auther/:id
 * @method put
 * @access private(only admin)
 */
router.put('/:id',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{
const{error} =validateUpdateauther(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}
    const auther=await Auther.findByIdAndUpdate(req.params.id,{
        $set:{firstName:req.body.firstName}
        ,lastName:req.body.lastName
    },{new:true});
if(auther){res.status(200).json({message:'auther has been update'})}
else{res.status(404).json({message:'auther not found'})}



}));

/**
 * @description delete auther 
 * @requires /api/auther/:id
 * @method delete
 * @access private(only admin)
 */
router.delete('/:id',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{

const auther=await Auther.findById(req.params.id);
if(auther){
    await Auther.findByIdAndDelete(req.params.id)
    res.status(200).json({message:'auther has been deleted'})}
else{res.status(404).json({message:'auther not found'})}



}));




module.exports=router;