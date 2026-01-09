import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [posts, setPosts] = useState(postData);

  const handleClickLike = (postId) => {
    const updatedPosts = posts.map((post) =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );

    setPosts(updatedPosts);
  };

  const handleClickDislike = (postId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id !== postId) return post;
      if (post.likes <= 0) return post;
      return { ...post, likes: post.likes - 1 };
    });

    setPosts(updatedPosts);
  };

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      {posts.map((post) => {
        return (
          <div key={post.id} class="post-item">
            <div class="post-header">
              <h2>
                {post.title} #{post.id}
              </h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{post.likes}</span>
              </div>
            </div>
            <p class="post-content">{post.content}</p>
            <div class="post-actions">
              <button
                class="like-button"
                onClick={() => handleClickLike(post.id)}
              >
                Like
              </button>
              <button
                class="dislike-button"
                onClick={() => handleClickDislike(post.id)}
              >
                Dislike
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Posts;
