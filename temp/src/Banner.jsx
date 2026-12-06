import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="container banner-container">

        {/* Left Column   */}
        <div className="banner-content">
          <p className="banner-tag">GOOD FOOD, GOOD MOOD</p>
          <h1 className="banner-title">
            Delicious Food, delivered to your door
          </h1>
          <p className="banner-desc">
            Discover your favourite meals from best restaurants around you.
          </p>

          <div className="search-box">
            <span className="serach-icon">🔍</span>
            <input type="text" placeholder="Search your favourite food..." />
            <button className="search-btn">Search</button>
          </div>
        </div>
        {/* Right Column */}
        <div className="banner-image-wrap">
            <img src="" alt="Delicious Pizza" className="banner-image" />
        </div>
      </div>
    </section>
  );
}
export default Banner;