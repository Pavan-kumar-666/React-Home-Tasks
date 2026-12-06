import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="logo">
          FullStack <span>FoodieHub.</span>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#offers">Offers</a></li>
          <li><a href="#about">About</a></li>
        </ul>

        <button className="login-btn">Login</button>
      </div>
    </header>
  );
}

export default Navbar;