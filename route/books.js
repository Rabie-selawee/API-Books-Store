const express=require('express')
const Router=express.Router();
const { getAllBooks, createBook, updateBook, deleteBook,getBookById } = require('../controllers/bookcontrollers');
const {verifyTokenAndAdmin}=require("../middleWare/verifyToken")


Router.get('/',getAllBooks);
Router.get('/:id',getBookById);
Router.post('/',verifyTokenAndAdmin,createBook);

Router.put('/:id',verifyTokenAndAdmin,updateBook);

Router.delete('/:id',verifyTokenAndAdmin,deleteBook);


/*
Router.route('/').get(getAllBooks).post(verifyTokenAndAdmin,createBook)
Router.route('/:id').get(getBookById).put(verifyTokenAndAdmin,updateBook)
                               .delete(verifyTokenAndAdmin,deleteBook)
*/




module.exports=Router;