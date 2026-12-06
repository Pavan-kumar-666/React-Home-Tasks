import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="container banner-container">
        <div className="banner-content">
          <p className="banner-tag">GOOD FOOD, GOOD MOOD</p>
          <h1 className="banner-title">
            Delicious food, delivered to your door!
          </h1>
          <p className="banner-desc">
            Discover your favourite meals from the best restaurants around you.
          </p>

          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search your favourite food..." />
            <button className="search-btn">Search</button>
          </div>
        </div>

        <div className="banner-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
            alt="Delicious Pizza"
            className="banner-image"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;