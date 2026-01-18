import {
    TextField,
    Button,
    Container,
    Typography,
    Box,
    Alert,
    Paper
} from "@mui/material";
import {useContext, useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {AuthContext} from "../context/AuthContext.jsx";
import api from "../services/api.js";


const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const {login} = useContext(AuthContext);


    const handleSubmit = async (event) => {

        event.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/sign-in", {
                email,
                password
            });

            const token = response.data.token;

            login(token);
            navigate("/");
        }
        catch (error) {
            setError("Invalid email or Password. Please try again!");
            console.log("Login failed : ", error);
        }


    }


    return (
        <Container component="main" maxWidth="xs">

            <Paper elevation={3} sx={{
                marginTop : 8,
                padding : 4,
                display : 'flex',
                flexDirection : 'column',
                alignItems : 'center'
            }}>
                
                <Typography component="h1" variant="h5">Sign In</Typography>

                {error && (
                    <Alert severity="error" sx={{width : '100%', mt : 2}}>{error}</Alert>
                )}


                <Box component="form" onSubmit={handleSubmit}  sx={{mt : 1}}>

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        label="Email Address"
                        name="email"
                        autoComplete="email"
                        autoFocus
                        value={email}
                        placeholder={"Enter your email here"}
                        onChange={ (e) => setEmail(e.target.value)}

                    />


                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="password"
                        label="Paswword"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        placeholder={"Enter your password here"}
                        onChange={ (e) => setPassword(e.target.value)}

                    />


                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                    >Sign In</Button>


                    <Link to="/register" style={{textDecoration : 'none'}}>
                        <Typography variant="body2" color="primary" align="center">
                            {"Don't have an account? Sign Up"}
                        </Typography>
                    </Link>

                </Box>


            </Paper>

        </Container>
    );


}


export default Login;