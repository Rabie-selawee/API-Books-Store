const mongoose = require('mongoose');
const Joi = require('joi');// validate input

const bookSchema = new mongoose.Schema({
    tital:{type: String,trim: true,required: true,min:3,max:30},
    auther:{type:mongoose.Schema.Types.ObjectId, required:true,
            ref:"Auther"
    },
    price:{type:Number,min:0,required:true},

    cover: {
        type: String,
        enum: ["hard","Nohard"],
        required: true,
       
    }
},{timestamps:true});

const BookModel = mongoose.model("BookModel", bookSchema);

function validatecreatbook(body){
     const schema = Joi.object({
  tital: Joi.string().min(3).trim().max(30).required(),

  auther: Joi.string().required(),

  price: Joi.number().min(0).required(),
  cover: Joi.string().valid("hard","Nohard").required()
})
 ;

return schema.validate(body);
}

function validateUpdatebook(body){
     const schema = Joi.object({
  tital: Joi.string().min(3).trim().max(30),

  auther: Joi.string(),

  price: Joi.number().min(0),
  cover: Joi.string().valid("hard","Nohard")

})
 ;

return schema.validate(body);
}

module.exports = {BookModel,validatecreatbook,validateUpdatebook};