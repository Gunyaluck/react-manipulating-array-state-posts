import { postData } from "../raw-data/post-data";
import { useState } from "react";

function Posts() {
  const [likes, setLikes] = useState(postData);

  function handleLike(postId) {
    setLikes(
      likes.map((like) =>
        like.id === postId ? { ...like, likes: like.likes + 1 } : like
      )
    );
  }

  function handleDislike(postId) {
    setLikes(
      likes.map((like) => {
        if (like.id === postId) {
          const newLikes = like.likes > 0 ? like.likes - 1 : 0;
          return { ...like, likes: newLikes };
        }
        return like;
      })
    );
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {postData.map((post) => (
          <div className="post-item" key={post.id}>
            <div className="post-header">
              <h2>{post.title}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{likes.find((like) => like.id === post.id)?.likes || 0}</span>
              </div>
            </div>
            <p className="post-content">{post.content}</p>
            <div className="post-actions">
              <button className="like-button" onClick={() => handleLike(post.id)}>
                Like
              </button>
              <button className="dislike-button" onClick={() => handleDislike(post.id)}>Dislike</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
