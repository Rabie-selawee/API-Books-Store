const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB(){

try{
   await mongoose.connect(process.env.MONGO_URL)
    console.log('connection to  mongoDb')
}catch(error){console.log('conection failed ',error)}



}


module.exports={connectDB};



/*   قديم
const dotenv=require('dotenv'); 
dotenv.config()
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log('connection to  mongoDb'))
.catch((error)=>console.log('conection failed ',error));
 */