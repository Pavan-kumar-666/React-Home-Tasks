import React from "react";
import "./FoodCard.css";

function FoodCard({ image, name, price, description, rating, time }) {
  return (
    <div className="food-card">
      <img src={image} alt={name} className="food-img" />

      <div className="food-body">
        <div className="food-top">
          <h3 className="food-name">{name}</h3>
          <span className="food-price">{price}</span>
        </div>

        <p className="food-desc">{description}</p>

        <div className="food-bottom">
          <span className="food-rating">⭐ {rating}</span>
          <span className="food-time">{time}</span>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;