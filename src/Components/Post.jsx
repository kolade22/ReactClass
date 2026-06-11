import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./Post.css";

const Post = () => {
  const { id } = useParams();
  const [postData, setPostData] = useState(null);
  useEffect(() => {
    axios
      .get(`https://dummyjson.com/posts/${id}`)
      .then((res) => {
        setPostData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);
  return (
    <div>
      {postData && (
        <div className="post-container">
          <h1 className="post-title">{postData.title}</h1>
          <p className="post-body">{postData.body}</p>
          <p className="post-tags">Tags: {postData.tags.join(", ")}</p>
          <p className="post-reactions">
            Reactions: Likes {postData.reactions.likes} | Dislikes{" "}
            {postData.reactions.dislikes}
          </p>
          <Link to="/api" className="post-link">
            Go Back Posts
          </Link>
        </div>
      )}
    </div>
  );
};

export default Post;
