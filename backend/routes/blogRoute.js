const express = require("express")
const { showBlogs, showBlog, addBlog, updateBlog, delBlog } = require("../controllers/blogController")

const blogRouter = express.Router()

blogRouter.get("/",showBlogs)
blogRouter.get("/:id",showBlog)
blogRouter.post("/",addBlog)
blogRouter.patch("/:id",updateBlog)
blogRouter.delete("/:id",delBlog)

module.exports = {blogRouter}