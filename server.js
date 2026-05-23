const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// 1. MIDDLEWARES (React code-oda sariya pesiyum, JSON data-va read pannavum)
app.use(cors()); // Intha line thaan unga error-a thadukkum!
app.use(express.json()); 

// 2. TEMPORARY DATABASE (Array-la posts-a store panna)
let postsArray = [
    // Default-a dummy data ethuvum venaam na unga frontend "No posts yet" nu azhaga kaatum
];

// 3. API ROUTES

// Route A: Ella post-aiyum fetch panna (GET Timeline)
// URL: http://localhost:5000/api/posts/timeline/all
app.get('/api/posts/timeline/all', (req, res) => {
    try {
        res.status(200).json(postsArray);
    } catch (error) {
        res.status(500).json({ message: "Posts retrieval failed!", error: error.message });
    }
});

// Route B: Pudhu post-a create panna (POST Create Post)
// URL: http://localhost:5000/api/posts
app.post('/api/posts', (req, res) => {
    try {
        const { desc } = req.body;

        // Input empty-a irundha error anupurathu
        if (!desc || desc.trim() === "") {
            return res.status(400).json({ message: "Content cannot be empty!" });
        }

        // Pudhiya post structure
        const newPost = {
            _id: Math.random().toString(36).substring(2, 9), // MongoDB ID mathiri dummy ID
            desc: desc,
            createdAt: new Date()
        };

        // Pudhu post-a list-oda muthal-la serkum (Latest post first)
        postsArray.unshift(newPost);

        // Success response-a anupurathu
        res.status(201).json(newPost);

    } catch (error) {
        res.status(500).json({ message: "Post creation failed!", error: error.message });
    }
});

// 4. SERVER STARTING
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 Server successfully running on Port: ${PORT}`);
    console.log(`🔗 Frontend endpoints are ready to accept requests!`);
    console.log(`==================================================`);
});