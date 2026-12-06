import React from "react";
import "./App.css";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Categories from "./Categories";
import FoodCard from "./FoodCard";
import Offers from "./Offers";
import Footer from "./Footer";

function App() {
  const popularDishes = [
    {
      id: 1,
      name: "Margherita Pizza",
      price: "₹249",
      description: "Classic cheese & tomato",
      rating: "4.5",
      time: "25–30 min",
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      name: "Cheese Burger",
      price: "₹149",
      description: "Juicy and full of flavour",
      rating: "4.3",
      time: "20–25 min",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Chicken Biryani",
      price: "₹299",
      description: "Aromatic dum biryani",
      rating: "4.8",
      time: "30–35 min",
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      name: "Chocolate Brownie",
      price: "₹99",
      description: "Rich and fudgy delight",
      rating: "4.6",
      time: "15–20 min",
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="app">
      <Navbar />
      <Banner />
      <Categories />

      <section className="section" id="menu">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-tag">CUSTOMER FAVOURITES</p>
              <h2 className="section-title">Popular dishes</h2>
            </div>
            <p className="section-subtitle">Fresh picks, loved by everyone.</p>
          </div>

          <div className="food-grid">
            {popularDishes.map((dish) => (
              <FoodCard
                key={dish.id}
                image={dish.image}
                name={dish.name}
                price={dish.price}
                description={dish.description}
                rating={dish.rating}
                time={dish.time}
              />
            ))}
          </div>
        </div>
      </section>

      <Offers />
      <Footer />
    </div>
  );
}

export default App;