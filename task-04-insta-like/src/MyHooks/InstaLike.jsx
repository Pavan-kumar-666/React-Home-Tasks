import React, { useState } from "react";
import "./InstaLike.css";
import {
  FaRegComment,
  FaRegPaperPlane,
  FaRegBookmark,
  FaEllipsisH,
} from "react-icons/fa";

export default function InstaLike(props) {
  let [like, setLike] = useState("🤍");

  let handleToggle = () => {
    setLike(like === "❤️" ? "🤍" : "❤️");
  };

  return (
    <div className="container">
      <div className="card">
        <div className="profile">
          <div className="profile-info">
            <img
              src={props.profileImage}
              alt="Profile"
              className="profile-icon"
            />

            <div>
              <h4>{props.username}</h4>
              <p>Hyderabad, India</p>
            </div>
          </div>

          <FaEllipsisH className="menu-icon" />
        </div>

        <div className="post">
          <img
            src={props.postImage}
            alt="Post"
          />
        </div>

        <div className="buttons">
          <span>
            <button onClick={handleToggle}>
              {like}
            </button>
          </span>

          <span>
            <FaRegComment />
          </span>

          <span>
            <FaRegPaperPlane />
          </span>

          <span>
            <FaRegBookmark />
          </span>
        </div>

        <div className="post-details">
          <h4>
            {like === "❤️" ? "Liked ❤️" : "Not Liked 🤍"}
          </h4>

          <p>
            <strong>{props.username}</strong> {props.caption}
          </p>
        </div>
      </div>
    </div>
  );
}