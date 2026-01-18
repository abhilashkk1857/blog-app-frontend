import {useContext, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext.jsx";
import api from "../services/api.js";
import {Alert, Box, Button, Container, Paper, TextField, Typography} from "@mui/material";

const Register = () => {

    const [formData, setFormData] = useState({
        firstName : '',
        lastName : '',
        email : '',
        password : ''
    });
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const {login} = useContext(AuthContext);


    const handleChange = (e) => {
        setFormData({...formData, [e.target.name] : e.target.value})
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/sign-up", formData);
            const token = response.data.token;
            login(token);
            navigate("/");
        }
        catch (err) {

            if (err.response && err.response.status === 409) {
                setError("User with this email already exists.");
            }
            else {
                setError("Registration failed! Check your inputs again.");
            }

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

                <Typography component="h1" variant="h5">Sign Up</Typography>

                {error && (
                    <Alert severity="error" sx={{width : '100%', mt : 2}}>{error}</Alert>
                )}


                <Box component="form" onSubmit={handleSubmit}  sx={{mt : 1}}>

                    <TextField
                        name="firstName"
                        required
                        fullWidth
                        label="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        margin="normal"
                        autoFocus
                    />


                    <TextField
                        name="lastName"
                        required
                        fullWidth
                        label="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        margin="normal"
                    />


                    <TextField
                        name="email"
                        required
                        fullWidth
                        label="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        margin="normal"
                    />


                    <TextField
                        name="password"
                        required
                        fullWidth
                        label="Password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        margin="normal"

                    />


                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                    >Sign Up</Button>


                    <Link to="/login" style={{textDecoration : 'none'}}>
                        <Typography variant="body2" color="primary" align="center">
                            {"Already have an account? Sign In"}
                        </Typography>
                    </Link>

                </Box>


            </Paper>

        </Container>
    );


}


export default Register;