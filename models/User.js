const mongoose = require('mongoose');
const Joi = require('joi');// validate input
const jwt=require("jsonwebtoken");
const passwordComplexity=require('joi-password-complexity')
const userSchema = new mongoose.Schema({
    email:{type: String,trim: true,required: true,min:5,max:100,unique:true},
    username:{type:String,trim: true,required: true,min:5,max:100,},
    password:{type:String,min:8,trim: true,required:true},

    isAdmin: {type: Boolean,default: false}
},{timestamps:true});
//بعد userSchema class   function(){ >>> this
userSchema.methods.generateToken= function(){

return jwt.sign({id:this._id,isAdmin:this.isAdmin},process.env.JWT_SECRET_KEY );

}




const User = mongoose.model("User", userSchema);

function validatRegestrUser(body){
     const schema = Joi.object({
  email: Joi.string().min(5).trim().max(100).required(),
  username: Joi.string().min(5).trim().max(100).required(),
  password: passwordComplexity().required(),
})
 ;

return schema.validate(body);
}

function validatLoginUser(body){
     const schema = Joi.object({
 email: Joi.string().min(5).trim().max(100).required(),
  password: Joi.string().min(6).trim().required(),
})
 ;

return schema.validate(body);
}

function validatUpdateUser(body){
     const schema = Joi.object({
  email: Joi.string().min(5).trim().max(100),
  username: Joi.string().min(5).trim().max(100),
  password: Joi.string().min(6).trim(),
})
 ;

return schema.validate(body);
}

function validateChangePassword(obj) {
  const schema = Joi.object({
    password: Joi.string().trim().min(6).required(),
  });
  return schema.validate(obj);
}
module.exports = {User,validatRegestrUser,validatUpdateUser,validatLoginUser,validateChangePassword};