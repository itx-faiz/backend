const mongoose = require("mongoose")

mongoose.connect("mongodb://127.0.0.1:27017").then(()=>{
    console.log("Your DB is connected")
}).catch(()=>{
    console.log("Your DB is not connected")
})

const UserSchema = new mongoose.Schema({
    fullname: String,
    email:{
    required:true,
    trim:true,
    unique:true,
    },
    password:String

})