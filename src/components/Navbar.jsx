import {useContext} from "react";
import {AuthContext} from "../context/AuthContext.jsx";
import {useNavigate, Link} from "react-router-dom";
import {AppBar, Box, Button, Toolbar, Typography} from "@mui/material";

const Navbar = () => {

    const {user, logout} = useContext(AuthContext);
    const navigate = useNavigate();

    function handleLogout () {
        logout();
        navigate("/login");
    }
    
    return (
        <AppBar position="fixed" >
            <Toolbar>

                <Typography variant="h6" component="div" sx={{flexGrow : 1}}>
                    <Link to="/" style={{color : "white", textDecoration : "none"}}>
                        Blog-App
                    </Link>
                </Typography>


                {user ? (
                    <Box>
                        <Button color="inherit" component={Link} to="/create-post">
                            Create Post
                        </Button>
                        <Button color="inherit" onClick={handleLogout}>
                            Logout
                        </Button>
                    </Box>
                ) : (
                    <Box>
                        <Button color="inherit" component={Link} to="/login">
                            Login
                        </Button>
                        <Button color="inherit" component={Link} to="/register">
                            Register
                        </Button>
                    </Box>
                )}

            </Toolbar>
        </AppBar>
    );

}


export default Navbar;