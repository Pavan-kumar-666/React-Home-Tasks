import React from "react";
import "./Categories.css";

function Categories() {
  const categories = [
    { id: 1, name: "Pizza", icon: "🍕" },
    { id: 2, name: "Burgers", icon: "🍔" },
    { id: 3, name: "Biryani", icon: "🍛" },
    { id: 4, name: "Desserts", icon: "🍰" },
  ];

  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-tag">EXPLORE</p>
            <h2 className="section-title">Browse by category</h2>
          </div>
          <p className="section-subtitle">
            Something delicious for every craving.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.id}>
              <div className="category-icon">{item.icon}</div>
              <h3 className="category-name">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;