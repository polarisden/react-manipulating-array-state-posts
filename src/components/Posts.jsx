import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [postCard, setPostCard] = useState([...postData]);

  const handleLike = (id) => {
    setPostCard(
      postCard.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleDislike = (id) => {
    setPostCard(
      postCard.map((post) =>
        post.id === id ? { ...post, likes: post.likes - 1 } : post
      )
    );
  };

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {postCard.map((post) => (
          <div key={post.id} class="post-item">
            <div class="post-header">
              <h2>{post.title}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{post.likes}</span>
              </div>
            </div>
            <p class="post-content">{post.content}</p>
            <div class="post-actions">
              <button onClick={() => handleLike(post.id)} class="like-button">
                Like
              </button>
              <button
                onClick={() => handleDislike(post.id)}
                class="dislike-button"
              >
                Dislike
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
