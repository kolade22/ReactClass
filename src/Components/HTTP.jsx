import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./HTTP.css";

const HTTP = () => {
  const [postData, setPostData] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/post")
      .then((response) => response.json())
      .then((data) => {
        setPostData(data.posts);
        console.log(postData);
      });

    // axios
    //   .get("https://dummyjson.com/post")
    //   .then((res) => {
    //     console.log(res);
    //   })
    //   .then((data) => {
    //     setPostData(res.data.posts);
    //     console.log(postData);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });
  }, []);

  return (
    <div className="http-container">
      {postData.map((post, i) => {
        return (
          <div key={i} className="post-item">
            <h2 className="post-item-title">{post.title}</h2>
            <p className="post-item-body">{post.body}</p>
            <Link to={`/post/${post.id}`} className="post-item-link">
              View More
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default HTTP;
