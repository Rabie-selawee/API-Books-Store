const express=require('express');
const router=express.Router();
const {verifyTokenAndAdmin}=require("../middleWare/verifyToken")
const{getAllAuthers,getAutherById,createAuther,updateAuther,deleteAuther}=require('../controllers/autherController')
//http methods /verbs
//route(التشارك req)
router.route('/').get(getAllAuthers).post(verifyTokenAndAdmin,createAuther);
router.route('/:id').get(getAutherById).put(verifyTokenAndAdmin,updateAuther).delete(verifyTokenAndAdmin,deleteAuther);


/* قديم
router.get('/',sent);
router.get('/',getAllAuthers);
router.get('/:id',getAutherById);
router.post('/',verifyTokenAndAdmin,createAuther);
router.put('/:id',verifyTokenAndAdmin,updateAuther);
router.delete('/:id',verifyTokenAndAdmin,deleteAuther);
*/


module.exports=router;