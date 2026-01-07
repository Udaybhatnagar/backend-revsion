const express =require("express");

const app=express();
app.use(express.json());

app.get("/",function(req,res){

  res.json({
    message:"uday bhatnagar"
  })
})

app.post('/signin',function(req,res){
  const {email,password}= req.body;

  res.send({
    message:"you have signedin succesfully"
  })
});


function agemiddleware(req,res,next){
  const age=req.body.age;

  if(age<18){
    res.send({
      message:"you can not signup"
    })
  }
  else{
    next()
  } 
}
app.post("/signup",agemiddleware,function(req,res){
  const {username,email,password}= req.body;

  res.send({
    message:"you have signup succesfully"
  })
})

app.get("/calculator",function(req,res){
  const n1=parseInt(req.query.a);
  const n2=parseInt(req.query .b);

  const sum=n1+n2
  res.send({
    message:`sum is ${sum}`
  })
})

app.listen(3000);

