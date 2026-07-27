const mongoose = require("mongoose")

const connectDB = ()=>{
    mongoose.connect("mongodb+srv://weeweq91sdac_db_user:o4kIqpR96h59KX2B@cluster0.wly7bfh.mongodb.net/blog")
    .then(()=>console.log("DB Connected"))
    .catch((err)=> console.log(err))
}

module.exports = {connectDB}