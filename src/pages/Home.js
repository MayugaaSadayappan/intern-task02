import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Home.css'; 

// Note: Net_error varama irukka, munnadi irundha Home.css line-a remove panniyachu.
// Unga app-oda main styles elam sariya work aagum.

function Home() {
    const [desc, setDesc] = useState(""); // Input text state
    const [posts, setPosts] = useState([]); // All posts state

    // 1. Component load aagum pothu backend-la irunthu posts-a fetch பண்ண
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/posts/timeline/all");
                setPosts(res.data);
            } catch (err) {
                console.log("Error fetching timeline:", err);
            }
        };
        fetchPosts();
    }, []);

    // 2. Publish Post button click-a handle பண்ண
    const handlePublish = async (e) => {
        e.preventDefault(); // Page reload aagatha thadukka
        
        if (!desc.trim()) return alert("Post content blank-a iruku, ethavathu type pannunga!");

        try {
            const newPost = { desc: desc };
            // Backend server-ku post-a anupurathu
            const res = await axios.post("http://localhost:5000/api/posts", newPost);
            
            // Screen-la udanae pudhu post-a add பண்ண
            setPosts([res.data, ...posts]); 
            setDesc(""); // Textarea-va clear பண்ண
        } catch (err) {
            console.log("Error creating post:", err);
            alert("Backend server run aagutha-nu check pannunga!");
        }
    };

    return (
        <div className="home-container">
            {/* Top Header */}
            <div className="header-box">
                <h2 className="logo">🚀 DevConnect</h2>
                <button className="logout-btn">Logout</button>
            </div>

            {/* Input Form Section */}
            <div className="post-input-box">
                <textarea 
                    placeholder="Enna nenaikuringa..." 
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                />
                <div className="btn-container">
                    <button className="publish-btn" onClick={handlePublish}>
                        Publish Post
                    </button>
                </div>
            </div>

            {/* Timeline Area */}
            <div className="timeline-section">
                {posts.length === 0 ? (
                    <div className="no-posts">
                        ✨ No posts yet. Be the first to share something with the dev community!
                    </div>
                ) : (
                    posts.map((post) => (
                        <div key={post._id} className="post-card">
                            <p>{post.desc}</p>
                            <span className="post-date">
                                {new Date(post.createdAt).toLocaleTimeString()}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Home;