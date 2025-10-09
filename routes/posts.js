import express from "express";
const router = express.Router();

let posts = [{userID: 1, title: "Post One"},
              {userID: 2, title: "Post Two"},
              {userID: 3, title: "Post Three"},]

// Get all posts && limit posts
router.get("/", (req, res, next) => {
  const limit = parseInt(req.query.limit)
  if (!isNaN(limit) && limit > 0){
    return res.json(posts.slice(0, limit));
  }

  res.json(posts)
});

// Get Specific Post ID
router.get("/:id", (req, res, next) => {
  const id = parseInt(req.params.id)
  const post = posts.find((post) => post.userID === id);

  if (!post) {
    const error = new Error(`Cant find post with the id of ${id}`)
    error.status = 404;
    return next(error);
  }
  res.status(200).json(post)
});

// Create new post
router.post('/', (req, res, next) => {
    // Check if req.body exists first!
    if (!req.body || !req.body.title) {
        const error = new Error(`Please Include a Title`);
        error.status = 400;
        return next(error);
    }

    const newPost = {
        userID: posts.length + 1,
        title: req.body.title,
    };

    posts.push(newPost);
    res.status(201).json(posts);
});

// Update a post
router.put('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.userID === id);

  if (!post) {
    return res.status(404).json({message: `Cant find post with the id of ${id}`});
  }

  post.title = req.body.title;
  res.status(200).json(posts)
});

// Delete a post
router.delete('/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.userID === id);

  if (!post) {
    return res.status(404).json({message: `Cant find post with the id of ${id}`});
  }

  posts = posts.filter((post) => post.userID !== id);
  res.status(200).json(posts);
});

export default router