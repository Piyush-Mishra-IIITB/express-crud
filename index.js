let express=require("express");
let app=express();
let port=8080;
const path=require("path");
const { v4: uuidv4 } = require("uuid");
let methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.listen(port,()=>{
    console.log("hii");
});
let list=[
     {  id:"2",
        username:"piyush",
        content:"iit b"
     },
     {  id:"1",
        username:"mishra",
        content:"iit M"
     },
     {  id:uuidv4(),
        username:"tanu",
        content:"iit D"
     }
];
app.get("/post",(req,res)=>{
    res.render("show",{list});
});

app.get("/post/new",(req,res)=>{
    res.render("new");
});
app.post("/post",(req,res)=>{
    let id=uuidv4();
    let{username,content}=req.body;
    console.log(req.body);
    list.push({id,username,content});
    res.redirect("/post");
});
app.get("/post/:id",(req,res)=>{
    console.log("working");
    let {id}=req.params;
    let post = list.find(p => p.id === id);
    if (!post) {
        return res.send("Post not found");
    };
    res.render("single",{post});
});
app.get("/post/:id/update",(req,res)=>{
    let {id}=req.params;
    let post = list.find(p => p.id === id);
    res.render("update",{post});
});
app.patch("/post/:id",(req,res)=>{
    let {id}=req.params;
    let {content}=req.body;
    let post = list.find(p => p.id === id);
    post.content=content;
    res.redirect("/post");
});
app.delete("/post/:id",(req,res)=>{
    let {id}=req.params;
    list=list.filter(p=>p.id!==id);
    res.redirect("/post");
})