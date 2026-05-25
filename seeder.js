const {connectDB}=require("./config/db");
const {BookModel}=require('./models/Book');//book model
const {Auther}=require('./models/Auther');//Auther model
require('dotenv').config();
const {books,authers}=require("./data");

//connection
connectDB();
 console.log(authers)

// import books
const importBooks=async ()=>{
try{
await BookModel.insertMany(books);
console.log("imported data");

}catch(error){
console.log(error);
process.exit(1);

}

}
//remove data
const removetBooks=async ()=>{
try{
await BookModel.deleteMany();
console.log("deleted data");

}catch(error){
console.log(error);
process.exit(1);

}}
// import authers
const importAuthers=async ()=>{
try{
await Auther.insertMany(authers);
console.log("imported Authers");

}catch(error){
console.log(error);
process.exit(1);

}

}



// 0     1       2
//node seeder -import
//run function >>>   node seeder -import
if(process.argv[2]==="-import"){importBooks();}
else if(process.argv[2]==="-remove"){removetBooks();}
else if(process.argv[2]==="-import_authers"){importAuthers();}
