import express from "express";
import posts from './routes/posts.js';
import logger from './middleware/logger.js';
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";

const app = express();


//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}))

//Logger Middleware
app.use(logger);

//Routes
app.use('/api/posts', posts)

// Error handler
app.use(notFound);
app.use(errorHandler);


app.listen(3000, () => console.log("Server running on port 3000"));