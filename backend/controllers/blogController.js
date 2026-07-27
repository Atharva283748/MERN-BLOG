const {blogModel} = require("../models/blogModel.js")

const addBlog = async(req,res)=>{
    try {
        const blog = await blogModel.create(req.body);
        res.status(200).json(blog);
    } catch (error) {
        console.log(error);
    }
}

const showBlog = async(req,res) =>{
    try {
        const blog = await blogModel.findById(req.params.id)
        res.status(200).json(blog);
    } catch (error) {
        console.log(error);
    }
}

const showBlogs = async(req,res) =>{
    try {
        const blogs = await blogModel.find()
        res.status(200).json(blogs);
    } catch (error) {
        console.log(error);
    }
}

const updateBlog = async(req,res) =>{
    try {
        const blogs = await blogModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.status(200).json(blogs);
    } catch (error) {
        console.log(error);
    }
}

const delBlog = async(req,res)=>{
    try {
         const blogs = await blogModel.findByIdAndDelete(req.params.id,{new:true})
        res.status(200).json(blogs);
    } catch (error) {
        console.log(error);
    }
}

module.exports = {addBlog,showBlog,showBlogs,updateBlog,delBlog}