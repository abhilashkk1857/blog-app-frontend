import './App.css'
import {AuthProvider} from "./context/AuthContext.jsx";
import {Container, CssBaseline} from "@mui/material";
import {Routes, BrowserRouter as Router, Route} from "react-router-dom";
import Login from "./pages/Login.jsx"
import Navbar from "./components/Navbar.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx"
import PostDetails from "./pages/PostDetails.jsx";
import CreatePost from "./pages/CreatePost.jsx";

function App() {

    return (
        <AuthProvider>
            <Router>
                <CssBaseline/>
                <Navbar/>
                <Container maxWidth={"lg"} sx={{mt : 4}}>
                    <Routes>
                        <Route path={"/"} element={<Home/>}/>
                        <Route path={"/login"} element={<Login/>}/>
                        <Route path={"/register"} element={<Register/>}/>
                        <Route path={"/create-post"} element={<CreatePost/>}/>
                        <Route path={"/posts/:id"} element={<PostDetails/>}/>
                    </Routes>
                </Container>
            </Router>
        </AuthProvider>
    );

}

export default App
