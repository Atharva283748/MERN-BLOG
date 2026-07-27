import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"

const AddBlog = ()=>{

    const [blog,setBlog] = useState({})
    const navigate = useNavigate()
    
    const handleSubmit = (e)=>{
        e.preventDefault()
        axios.post("http://localhost:3000/",blog)
        .then((res)=> navigate("/"))
        .catch((err)=>console.log(err))
    }

    return(
        <>
            <div
                class="container"
            >
                <div
                    class="row justify-content-center align-items-center g-2"
                >
                    <div class="col">
                        <div class="card">

                            <div class="card-body">
                                <h4 class="card-title">Add Blog</h4>
                                <form onSubmit={ handleSubmit }>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            onChange={ (e) => setBlog({ ...blog, title: e.target.value }) }
                                        />
                                        <label for="formId1">Title</label>
                                    </div>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            onChange={ (e) => setBlog({ ...blog, content: e.target.value }) }
                                        />
                                        <label for="formId1">Content</label>
                                    </div>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            onChange={ (e) => setBlog({ ...blog, imageUrl: e.target.value }) }
                                        />
                                        <label for="formId1">Image Url </label>
                                    </div>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="formId1"
                                            id="formId1"
                                            placeholder=""
                                            onChange={ (e) => setBlog({ ...blog, author: e.target.value }) }
                                        />
                                        <label for="formId1">Author</label>
                                    </div>
                                    <button
                                        type="submit"
                                        class="btn btn-primary"
                                    >
                                        Add
                                    </button>

                                </form>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </>
    )
}

export default AddBlog