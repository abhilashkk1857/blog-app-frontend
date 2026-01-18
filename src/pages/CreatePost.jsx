import {useEffect, useState} from "react";
import api from "../services/api.js";
import {useNavigate} from "react-router-dom";
import {
    Alert,
    Box, Button,
    CircularProgress,
    Container,
    FormControl,
    InputLabel, MenuItem,
    Paper, Select,
    TextField,
    Typography
} from "@mui/material";

const CreatePost = () => {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/categories");
                setCategories(response.data);
            }
            catch (err) {
                setError("Could not load the categories! The server might be down.");
                console.error("Failed to load the categories.", err);
            }
            finally {
                setLoading(false);
            }
        }

        fetchCategories();
    }, []);

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!title || !content || !categoryId) {
            setError("All fields are required!");
            return;
        }


        try {
            const response = await api.post("/posts", {
                title : title,
                content : content,
                categoryId : categoryId
            });

            navigate(`/posts/${response.data.id}`);
        }
        catch (err) {
            setError("Failed to create the post. Please try again.");
            console.error(err);
        }
    }



    if (loading) return (<Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>);

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{p : 4, mt : 4}} >

                <Typography variant="h4" gutterBottom>
                    Create New Post
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                <Box component="form" onSubmit={handlePostSubmit}>

                    <TextField
                        label="Post Title"
                        fullWidth
                        margin="normal"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />


                    <FormControl fullWidth margin="normal" required>
                        <InputLabel>Category</InputLabel>
                        <Select
                            value={categoryId}
                            label="Category"
                            onChange={(e) => setCategoryId(e.target.value)}
                        >
                            {categories.map((cat) => (
                                <MenuItem key={cat.id} value={cat.id}>
                                    {cat.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>


                    <TextField
                        label="Content"
                        fullWidth
                        multiline
                        rows={6}
                        margin="normal"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                        placeholder="Write your masterpiece here..."
                    />


                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{ mt: 3 }}
                    >
                        Publish Post
                    </Button>

                </Box>

            </Paper>
        </Container>
    );

}


export default CreatePost;