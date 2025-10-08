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

let allChat = [
    {
        from: "sakshi",
        to: "ankita",
        msg: "please send me amazon code",
        created_at: new Date(),
    },
    {
        from: "anshika",
        to: "anjali",
        msg: "please come to the home with me",
        created_at: new Date(),
    },
    {
        from: "deepanjali",
        to: "mukesh",
        msg: "i love you at first sight",
        created_at: new Date(),
    },
    {
        from: "Anand",
        to: "Shubham",
        msg: "brother please arrange two thousand rupees urgently",
        created_at: new Date(),
    },
];
Chat.insertMany(allChat);