import {useParams, Link, useNavigate} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {AuthContext} from "../context/AuthContext.jsx";
import api from "../services/api.js";
import {
    Alert,
    Avatar,
    Box, Button,
    Chip,
    CircularProgress,
    Container,
    Divider, Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

const PostDetails = () => {

    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    useEffect(() => {
        const fetchData = async () => {
            try {
                const [postResponse, commentResponse] = await Promise.all([
                    api.get(`/posts/${id}`),
                    api.get(`/posts/${id}/comments`)
                ]);

                setPost(postResponse.data);
                setComments(commentResponse.data.content || []);
            }
            catch (err) {
                setError("Failed to load the post data");
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [id]);



    const handleCommentSubmit = async () => {
        if (!newComment.trim()) return;

        console.log("*** newComment = " , newComment)

        try {
            const response = await api.post(`/posts/${id}/comments`, {
                content : newComment.toString()
            });
            setComments([response.data, ...comments]);
            setNewComment("");
        }
        catch (err) {
            setError("Failed to post the comment! please try again.");
            console.error(err);
        }
    }


    const handleDeletePost = async () => {

        if (!window.confirm("Are you sure you want to delete this post!!!")) return;

        try {
            await api.delete(`/posts/${id}`);
            navigate("/");
        }
        catch (err) {
            setError("You are not authorized to delete this post!");
            console.error(err);
        }


    }



    if (loading) return <Box sx={{display : 'flex', justifyContent : 'center', mt : 10}}><CircularProgress/></Box>
    if (error) return <Alert severity="error" sx={{mt : 4}}>{error}</Alert>
    if (!post) return <Alert severity="error" sx={{mt : 4}}>"Post Not Found!</Alert>


    return (
        <Container maxWidth="md" sx={{py : 4}}>
            <Box sx={{mb : 4}}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{mb: 2}}>
                    <Chip label={post.category.name} color="primary" variant="outlined" sx={{mb : 2}}/>

                    {user && (
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={handleDeletePost}
                        >
                            <DeleteIcon/>
                        </Button>
                    )}
                </Stack>

                <Typography variant="h3" component="h1" gutterBottom>{post.title}</Typography>

                <Stack direction="row" alignItems="center" spacing={2} sx={{mb : 4}}>

                    <Avatar sx={{bgcolor : "primary.main"}}>
                        {post.author.firstName[0]}
                    </Avatar>

                    <Box>

                        <Typography variant="subtitle1" fontWeight="bold">
                            {post.author.firstName} {post.author.lastName}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                            {new Date(post.createdAt).toLocaleDateString()}
                        </Typography>

                    </Box>

                </Stack>

                <Typography variant="body1" sx={{ lineHeight: 1.8, fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
                    {post.content}
                </Typography>
            </Box>



            <Divider sx={{ my: 6 }} />



            <Box>
                <Typography variant="h5" gutterBottom>
                    Comments ({comments.length})
                </Typography>

                {user ? (
                    <Box sx={{ mb: 4, mt: 2 }}>
                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            placeholder="Write a thoughtful comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            sx={{ mb: 2 }}
                        />
                        <Button variant="contained" onClick={handleCommentSubmit}>
                            Post Comment
                        </Button>
                    </Box>
                ) : (
                    <Alert severity="info" sx={{ mb: 4 }}>
                        Please <Link to="/login">login</Link> to write a comment.
                    </Alert>
                )}


                <Stack spacing={3}>

                    { comments.map( (comment) => (
                        <Paper key={comment.id} elevation={1} sx={{ p: 2, bgcolor: 'grey.50' }}>
                            <Stack direction="row" spacing={2}>
                                <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>
                                    {comment.author.firstName[0]}
                                </Avatar>
                                <Box>
                                    <Typography variant="subtitle2" fontWeight="bold">
                                        {comment.author.firstName} {comment.author.lastName}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                                        {new Date(comment.createdAt).toLocaleDateString()}
                                    </Typography>
                                    <Typography variant="body2">
                                        {comment.content}
                                    </Typography>
                                </Box>
                            </Stack>
                        </Paper>
                    ))}

                    {comments.length === 0 && (
                        <Typography color="text.secondary">No comments yet. Be the first!</Typography>
                    )}

                </Stack>

            </Box>

        </Container>
    );

}

export default PostDetails;