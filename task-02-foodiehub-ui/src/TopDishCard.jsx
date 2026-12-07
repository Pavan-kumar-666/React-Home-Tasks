import React from "react";
import "./TopDishCard.css";

function TopDishCard({ image, name, rank }) {
  return (
    <div className="top-dish-card">
      <img src={image} alt={name} className="top-dish-img" />
      <span className="top-dish-rank">{rank}</span>
    </div>
  );
}

export default TopDishCard;