const mongoose = require('mongoose');
const Joi = require('joi');// validate input

const autherSchema = new mongoose.Schema({
    firstName: {
        type: String,
        trim: true,
        required: true,
        min:3,
        max:30
    },
    lastName: {
        type: String,
        trim: true,
        required: true,
        min:3,
        max:30
    }
},{timestamps:true});

const Auther = mongoose.model("Auther", autherSchema);

function validatecreatauther(body){
     const schema = Joi.object({
  firstName: Joi.string().min(3).trim().max(30).required(),

  lastName: Joi.string().min(3).trim().max(30).required(),


})
 ;

return schema.validate(body);
}

function validateUpdateauther(body){
     const schema = Joi.object({
  firstName: Joi.string().min(3).trim().max(30),

  lastName: Joi.string().min(3).trim().max(30),


})
 ;

return schema.validate(body);
}

module.exports = {Auther,validateUpdateauther,validatecreatauther};