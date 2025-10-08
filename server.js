import express from "express";
import posts from './routes/posts.js';

const app = express();


//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}))


app.use('/api/posts', posts)

app.listen(3000, () => console.log("Server running on port 3000"));