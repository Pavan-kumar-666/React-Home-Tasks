import React from "react";
import "./App.css";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Categories from "./Categories";
import TopDishCard from "./TopDishCard";
import FoodCard from "./FoodCard";
import Offers from "./Offers";
import Footer from "./Footer";

function App() {
  const topDishes = [
    {
      name: "Hyderabadi Chicken Dum Biryani",
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Margherita Cheese Pizza",
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Double Patty Cheese Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Paneer Tikka Masala",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Crispy Masala Dosa",
      image:
        "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Tandoori Chicken Platter",
      image:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Schezwan Hakka Noodles",
      image:
        "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Loaded Peri Peri Fries",
      image:
        "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Fudgy Chocolate Brownie",
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Belgian Waffle & Ice Cream",
      image:
        "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80",
    },
  ];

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

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-tag">TRENDING NOW</p>
              <h2 className="section-title">Top 10 dishes today</h2>
            </div>
            <p className="section-subtitle">Most ordered across the city.</p>
          </div>

          <div className="top-dishes-row">
            {topDishes.map((dish, index) => (
              <TopDishCard
                key={index}
                image={dish.image}
                name={dish.name}
                rank={index + 1}
              />
            ))}
          </div>
        </div>
      </section>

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