const express=require('express');//console.log(express());
const logger=require('./middleWare/logger');
//const userRouter=require('./route/user'); قديم
const {connectDB}=require("./config/db");
const path=require('path');
const helmet=require('helmet');
const cors=require('cors');

//dotenv and connect
connectDB();



const app=express();
app.use(express.json());            //apply middlewares express().json تحول جيسون ل جافا سكربت يفهمه اكسبرس
// app.use for apply middlewares(post) 
app.use(logger);

//helmet
app.use(helmet());// امان واضافه على هيدرز الريسبونس
//cors
app.use(cors());// ليستفيد رياكت من api ,or app.use(cors({origin:"http://localhost:3000"})) or app.use(cors({origin:"*"}));


//set engine
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname,'images')));

//routes

app.use('/password',require('./route/password'));
app.use('/api/books',require('./route/books'));//urlثابت ,file route
app.use('/api/auther',require('./route/auther'));
app.use('/api/auth',require('./route/auth'));
app.use('/api/user',require('./route/user'));
app.use('/api/upload',require('./route/upload'));










//error handling and not found html error
const error=require('./middleWare/error');

app.use(error.Notfound);
app.use(error.handlererror);



const port =process.env.PORT;
app.listen(port,()=>console.log(`server is running in mode ${process.env.NODE_ENV} on port :${port}`));




/*const books=[                                       لتذكير
    {
    id:1,
    tital:'red bad',
    auther:'rabie',
    price:10
     },
{   id:2,
    tital:' romio',
    auther:'deeb',
    price:16

}]


//http methods /verbs
app.get('/',(req,res)=>{
    res.send('hello welcome is express')
});
app.get('/api/books',(req,res)=>{
    res.status(200).json(books)
});

app.get('/api/books/:id',(req,res)=>{
    const book = books.find(b=>b.id===parseInt(req.params.id)) // url string
    if(book){res.status(200).json(book);}
    else{res.status(404).json({messag:'book not fuond'});}
});



//2_app.post();    req>> object >body

const Joi = require('joi');// validate input





app.post('/api/books',(req,res)=>{
    console.log(req.body)
    const schema = Joi.object({
  tital: Joi.string().min(3).trim().max(30).required(),

  auther: Joi.string().min(3).trim().max(30).required(),

  price: Joi.number().min(0).required(),

})
 ;

const{error} =schema.validate(req.body);

if(error){return res.status(400).json({message:error.details[0].message})}
const book={
    id:books.length+1,
    tital:req.body.tital,
    auther:req.body.auther,
    price:req.body.price
}
books.push(book);
res.status(201).json(books); // 201 >created succecsfully



});





*/