import {useEffect, useState} from "react";
import api from "../services/api.js";
import {
    Alert,
    Box, Button,
    Card,
    CardActions,
    CardContent,
    Chip,
    CircularProgress,
    Container,
    Stack,
    Typography
} from "@mui/material";
import {Link} from "react-router-dom"

const Home = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [isLast, setIsLast] = useState(false);


    useEffect(() => {

        const fetchPosts = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/posts?page=${page}&size=10&sortBy=createdAt&sortDir=desc`);
                setPosts(response.data.content);
                setTotalPages(response.data.totalPages);
                setIsLast(response.data.last);
            }
            catch (err) {
                setError("Failed to load the posts!");
                console.error(err)
            }
            finally {
                setLoading(false);
            }
        }

        fetchPosts();

    }, [page]);



    if (loading) {
        return (
            <Box sx={{display:"flex", justifyContent:"center", mt : 10}}>
                <CircularProgress/>
            </Box>
        );
    }

    if (error) {
        return (<Alert severity="error" sx={{mt : 4}}>{error}</Alert>)
    }


    return (
        <Container maxWidth="md">
            <Box sx={{my : 4, textAlign : "center"}}>
                <Typography varient="h3" component="h2" gutterBottom>Latest Insights</Typography>

                <Typography variant="subtitle1" color="text.secondary">Explore articles on Technology, Travel, and more.</Typography>
            </Box>

            {posts.length === 0 && (
                <Alert severity="info">No posts found. Be the first to create one!</Alert>
            )}


            <Stack spacing={4}>
                {posts.map(post => (
                    <Card key={post.id} elevation={2}>
                        <CardContent >
                            <Box sx={{mb : 2}}>
                                <Chip
                                    label={post.category.name}
                                    color="primary"
                                    variant="outlined"
                                    size="small"
                                />
                                <Typography variant="caption" sx={{ ml: 1, color: 'text.secondary' }}>
                                    {new Date(post.createdAt).toLocaleDateString()}
                                </Typography>
                            </Box>

                            <Typography variant="h5" component="div" gutterBottom>
                                {post.title}
                            </Typography>

                            <Typography sx={{ mb: 1.5 }} color="text.secondary" variant="body2">
                                By {post.author.firstName} {post.author.lastName}
                            </Typography>

                            <Typography variant="body1">
                                {post.content.length > 150
                                    ? post.content.substring(0, 150) + "..."
                                    : post.content}
                            </Typography>

                            <CardActions>
                                <Button size="small" component={Link} to={`/posts/${post.id}`}>
                                    Read Full Article
                                </Button>
                            </CardActions>
                        </CardContent>
                    </Card>
                )
                )}
            </Stack>

            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4, gap: 2 }}>
                <Button
                    variant="outlined"
                    disabled={page === 0}
                    onClick={() => setPage(p => p - 1)}
                >
                    Previous
                </Button>

                <Typography variant="body1" sx={{ alignSelf: 'center' }}>
                    Page {page + 1} of {totalPages}
                </Typography>

                <Button
                    variant="outlined"
                    disabled={isLast}
                    onClick={() => setPage(p => p + 1)}
                >
                    Next
                </Button>
            </Box>

        </Container>
    );

}


export default Home;










