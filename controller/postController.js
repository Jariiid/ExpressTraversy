// Sample data
let posts = [
    {userID: 1, title: "Post One"},
    {userID: 2, title: "Post Two"},
    {userID: 3, title: "Post Three"},
];

// @desc    Get all posts
// @route   GET /api/posts
export const getPosts = (req, res, next) => {
    const limit = parseInt(req.query.limit);
    
    if (!isNaN(limit) && limit > 0) {
        return res.json(posts.slice(0, limit));
    }

    res.json(posts);
};

// @desc    Get single post
// @route   GET /api/posts/:id
export const getPost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.userID === id);

    if (!post) {
        const error = new Error(`Can't find post with the id of ${id}`);
        error.status = 404;
        return next(error);
    }
    
    res.status(200).json(post);
};

// @desc    Create new post
// @route   POST /api/posts
export const createPost = (req, res, next) => {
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
};

// @desc    Update post
// @route   PUT /api/posts/:id
export const updatePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.userID === id);

    if (!post) {
        const error = new Error(`Can't Update Post with the id of ${id}`);
        error.status = 404;
        return next(error);
    }

    if (!req.body || !req.body.title) {
        const error = new Error(`Please Include a Title to Update`);
        error.status = 400;
        return next(error);
    }

    post.title = req.body.title;
    res.status(200).json(posts);
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
export const deletePost = (req, res, next) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.userID === id);

    if (!post) {
        const error = new Error(`Can't Delete Post with the id of ${id}`);
        error.status = 404;
        return next(error);
    }

    posts = posts.filter((post) => post.userID !== id);
    res.status(200).json(posts);
};