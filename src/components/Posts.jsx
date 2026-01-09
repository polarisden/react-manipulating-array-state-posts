import { useState } from "react";
import {postData} from "/src/raw-data/post-data"

function Posts() {
  const [countLike, setCountLike] = useState(postData)

  function increaseLike(index){
    let newData = {...countLike}
    newData[index].likes += 1
    setCountLike(newData)
  }

  function decreaseLike(index){
    let newData = {...countLike}
    newData[index].likes -= 1
    if (newData[index].likes <= 0) {
      newData[index].likes = 0
    }
    setCountLike(newData)
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      {postData.map((value,index) => 
        <div className="post-list" key={value.id}>
          <div className="post-item">
            <div className="post-header">
              <h2>{value.title}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{countLike[index].likes}</span>
              </div>
            </div>
            <p className="post-content">{value.content}</p>
            <div className="post-actions">
              <button className="like-button" onClick={() => increaseLike(index)}>Like</button>
              <button className="dislike-button" onClick={() => decreaseLike(index)}>Dislike</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Posts;
