import React from "react";
import "./Navbar.css";

function Navbar(){
    return(
       
        <header className="navbar">
            <div className="container navbar-container">
                <a href="#" className="logo">Full Stack <span>FoodieHub</span></a>
                <ul className="nav-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Menu</a></li>
                    <li><a href="#">Offers</a></li>
                    <li><a href="#">About</a></li>
                </ul>
                <button className="login-btn">Login</button>
            </div>
        </header>
        
    )
}
export default Navbar;