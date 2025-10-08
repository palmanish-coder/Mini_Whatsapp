const express = require("express");
const app = express();
const port = 8080; 


const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}
main() 
  .then(()=>{
   console.log("connection is successful");
})
.catch((err)=>{
    console.log(err);
})
// in serting data in chat model
/*let chat1 = new Chat({
    from: "himanshu",
    to: "Manish Pal",
    msg: "Ask Anshika for the WD notes and send them to me",
    created_at: new Date()
})

chat1.save().then((res)=>{
    console.log(res)
}).catch((err)=>{
    console.log(err);
})*/


const path = require("path");
const methodOverride = require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine" , "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

app.listen(port, ()=>{
    console.log(`server is listening on port: ${port}`);
})

app.get("/", (req , res)=>{
    res.send("root is working!");
})

// index route
app.get("/chats", async(req,res)=>{
    let Chats = await Chat.find();
    res.render("index.ejs", {Chats});
})

// new route
app.get("/chats/new", (req,res)=>{
    res.render("new.ejs");
})

// create route
app.post("/chats", (req,res)=>{
    let {from, to, msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    newChat.save().then((res)=>{
        console.log("chat was saved in db");
    }).catch((err)=>{
        console.log(err);
    });
    res.redirect("/chats");
})

// edit route
app.get("/chats/:id/edit", async(req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
})

//update route
app.put("/chats/:id", async(req , res)=>{
    let {id} = req.params;
    let {msg: newMsg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id,  { msg: newMsg }, {runValidators: true, new: true});
    res.redirect("/chats");
})

//destroy route
app.delete("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
})
