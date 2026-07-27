import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import AddBlog from "./components/AddBlog"
import EditBlog from "./components/EditBlog"
import ShowBlog from "./components/ShowBlog"
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/add" element={<AddBlog/>}/>
          <Route path="/edit/:id" element={<EditBlog/>}/>
          <Route path="/:id" element={<ShowBlog/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default App
