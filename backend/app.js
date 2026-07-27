const express = require("express")
const cors = require("cors")
const { connectDB } = require("./db.js")
const { blogRouter } = require("./routes/blogRoute.js")

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())
app.use("/",blogRouter)

connectDB()

app.listen(3000,()=>{
    console.log("Server Running");
})

