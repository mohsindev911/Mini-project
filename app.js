const express=require('express');
const app=express();
const path=require('path')
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.use(express.static(path.join(__dirname,'public')))

const UserModel=require('./Models/user')

app.get('/', (req, res)=>{
    res.render('index')
});
app.post('/create', async (req,res) =>{
    let {Name, email, image}=req.body;
   let CreatedUser= await UserModel.create({
        Name,
        email,
        image
    })
  res.redirect('/read')
})
app.get('/read', async (req, res)=>{
    let users= await UserModel.find()
    res.render('read',{users})
})
app.get('/delete/:userid', async (req, res)=>{
  let deleted= await UserModel.findOneAndDelete({_id:req.params.userid})
   res.redirect('/read')
})
app.get('/edit/:userid', async (req, res)=>{
  let UpdatedUser= await UserModel.findOne({_id:req.params.userid})
   res.render('update',{UpdatedUser})
})
app.post('/update/:userid', async (req, res)=>{
    let {Name, email, image}=req.body;
  let Updated= await UserModel.findOneAndUpdate({_id:req.params.userid},{Name, email, image},{new:true});
   res.redirect('/read')
})
app.listen(2000,function(err){
    if (err) console.log(err)
        else console.log("your server start at port 2000")
})