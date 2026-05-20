const express=require('express')
const Router=express.Router();
const {BookModel,validatecreatbook,validateUpdatebook}=require('../models/Book');//Auther model
const asyncHandler=require('express-async-handler');//بديل try catch
const {verifyTokenAndAdmin}=require("../middleWare/verifyToken")


//http methods /verbs
/**
 * @description send message
 * @requires /api/books
 * @method get
 * @access public
 */
/*Router.get('/',asyncHandler((req,res)=>{
    res.send('hello welcome is express')
}));*/
/**
 * @description get all books
 * @requires /api/books
 * @method get
 * @access public
 */
Router.get('/',asyncHandler(async(req,res)=>{
    const books=await BookModel.find().populate("auther");
    res.status(200).json(books)
}));

/**
 * @description get  books by id
 * @requires /api/books/:id
 * @method get
 * @access public
 */
Router.get('/:id',asyncHandler(async(req,res)=>{
    const book =await BookModel.findById(req.params.id).populate("auther");
    if(book){res.status(200).json(book);}
    else{res.status(404).json({messag:'book not fuond'});}
    
}));







/**
 * @description create new book 
 * @requires /api/books
 * @method post
 * @access private(only admin)
 */

Router.post('/',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{
    
const result =validatecreatbook(req.body);

if(result.error){return res.status(400).json({message:result.error.details[0].message})}
const book= await new BookModel({
    tital:req.body.tital,
    auther:req.body.auther,
    price:req.body.price,
    cover:req.body.cover
}) 
const results =await book.save()
res.status(201).json(results); // 201 >created succecsfully



}));
/**
 * @description update  book 
 * @requires /api/books/:id
 * @method put
 * @access private(only admin)
 */
Router.put('/:id',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{
const{error} =validateUpdatebook(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}
const book=await BookModel.findByIdAndUpdate(req.params.id,
    {$set:{
        tital:req.body.tital,
    auther:req.body.auther,
    price:req.body.price,
    cover:req.body.cover
    }},{new:true}
)
if(book){res.status(200).json({message:'book has been update'})}
else{res.status(404).json({message:'book not found'})}

}));

/**
 * @description delete book 
 * @requires /api/books/:id
 * @method deeb
 * @access private(only admin)
 */
Router.delete('/:id',verifyTokenAndAdmin,asyncHandler(async(req,res)=>{

const book= await BookModel.findById(req.params.id);
if(book){
    await BookModel.findByIdAndDelete(req.params.id)
    res.status(200).json({message:'book has been deleted'})}
else{res.status(404).json({message:'book not found'})}

}))







module.exports=Router;