import express from "express";
import posts from './routes/posts.js';
import logger from './middleware/logger.js';

const app = express();


//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}))

//Logger Middleware
app.use(logger);

app.use('/api/posts', posts)

app.listen(3000, () => console.log("Server running on port 3000"));