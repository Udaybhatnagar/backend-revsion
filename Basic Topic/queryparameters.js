const express=require("express");
const app=express();

app.use(express.json());

app.get("/calculator",(req,res)=>{
    const n1=parseInt(req.query.a);
    const n2=parseInt(req.query.b);

   const sum=n1+n2;
    res.send({
        message:`sum is ${sum}`
    })
})

app.listen(3000);