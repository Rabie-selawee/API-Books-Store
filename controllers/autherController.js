const {Auther,validatecreatauther,validateUpdateauther}=require('../models/Auther');//Auther model
const asyncHandler=require('express-async-handler');//بديل try catch




/**
 * @description get all authers
 * @requires /api/auther
 * @method get
 * @access public
 */
const getAllAuthers= asyncHandler(async(req,res)=>{
    const {pageNumber}=req.query;
    const authers=await Auther.find().skip((pageNumber-1)*2).limit(2)
    .sort({lastName:-1}).select(" -_id");
    res.status(200).json(authers);

});

/**
 * @description get  authers by id
 * @requires /api/auther/:id
 * @method get
 * @access public
 */
const getAutherById=asyncHandler(
    async(req,res)=>{
    const auther = await Auther.findById(req.params.id);// url string
    if(auther){res.status(200).json(auther);}
    else{res.status(404).json({messag:'auther not fuond'});}

});


/**
 * @description create new auter 
 * @requires /api/auther
 * @method post
 * @access private(only admin)
 */

const createAuther=asyncHandler(async(req,res)=>{
    console.log(req.body)
    
const{error} =validatecreatauther(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}

const createAuther=new Auther({
   firstName:req.body.firstName,
   lastName:req.body.lastName,
    
}) 

const result=await createAuther.save();

res.status(201).json(result); // 201 >created succecsfully



});


/**
 * @description update  authers 
 * @requires /api/auther/:id
 * @method put
 * @access private(only admin)
 */
const updateAuther=asyncHandler(async(req,res)=>{
const{error} =validateUpdateauther(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}
    const auther=await Auther.findByIdAndUpdate(req.params.id,{
        $set:{firstName:req.body.firstName}
        ,lastName:req.body.lastName
    },{new:true});
if(auther){res.status(200).json({message:'auther has been update'})}
else{res.status(404).json({message:'auther not found'})}



});

/**
 * @description delete auther 
 * @requires /api/auther/:id
 * @method delete
 * @access private(only admin)
 */
const deleteAuther=asyncHandler(async(req,res)=>{

const auther=await Auther.findById(req.params.id);
if(auther){
    await Auther.findByIdAndDelete(req.params.id)
    res.status(200).json({message:'auther has been deleted'})}
else{res.status(404).json({message:'auther not found'})}



});

module.exports={getAllAuthers,getAutherById,createAuther,updateAuther,deleteAuther}