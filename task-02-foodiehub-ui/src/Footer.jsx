import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-container">
        <div>
          <h3 className="footer-logo">
            Fullstack <span>FoodieHub.</span>
          </h3>
          <p className="footer-about">
            Bringing happiness to your table, one meal at a time.
          </p>
        </div>

        <div>
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#offers">Offers</a></li>
          </ul>
          <div className="footer-socials">
            <a href="#instagram">Instagram</a>
            <a href="#twitter">Twitter</a>
            <a href="#facebook">Facebook</a>
          </div>
        </div>

        <div className="footer-contact">
          <h4 className="footer-heading">Contact</h4>
          <p>hello@foodiehub.com</p>
          <p>+91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;