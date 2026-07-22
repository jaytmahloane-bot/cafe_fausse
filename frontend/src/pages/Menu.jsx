import React from "react";
import Divider from "../components/Divider";
import "../styles/menu.css";

const MENU = [
  {
    category: "Starters",
    items: [
      {
        name: "Bruschetta",
        description: "Fresh tomatoes, basil, olive oil, and toasted baguette slices.",
        price: "8.50",
      },
      {
        name: "Caesar Salad",
        description: "Crisp romaine with homemade Caesar dressing.",
        price: "9.00",
      },
    ],
  },
  {
    category: "Main Courses",
    items: [
      {
        name: "Grilled Salmon",
        description: "Served with lemon butter sauce and seasonal vegetables.",
        price: "22.00",
      },
      {
        name: "Ribeye Steak",
        description: "12 oz prime cut with garlic mashed potatoes.",
        price: "28.00",
      },
      {
        name: "Vegetable Risotto",
        description: "Creamy Arborio rice with wild mushrooms.",
        price: "18.00",
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        name: "Tiramisu",
        description: "Classic Italian dessert with mascarpone.",
        price: "7.50",
      },
      {
        name: "Cheesecake",
        description: "Creamy cheesecake with berry compote.",
        price: "7.00",
      },
    ],
  },
  {
    category: "Beverages",
    items: [
      { name: "Red Wine (Glass)", description: "A selection of Italian reds.", price: "10.00" },
      { name: "White Wine (Glass)", description: "Crisp and refreshing.", price: "9.00" },
      { name: "Craft Beer", description: "Local artisan brews.", price: "6.00" },
      { name: "Espresso", description: "Strong and aromatic.", price: "3.00" },
    ],
  },
];

export default function Menu() {
  return (
    <>
      <section className="page-hero page-hero--menu">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--color-gold-soft)" }}>
            Our Menu
          </span>
          <h1>A table set for four courses.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {MENU.map((group, i) => (
            <div key={group.category} className="menu-group">
              <div className="menu-group__heading">
                <h2>{group.category}</h2>
              </div>
              <ul className="menu-list">
                {group.items.map((item) => (
                  <li className="menu-item" key={item.name}>
                    <div className="menu-item__name-row">
                      <h3>{item.name}</h3>
                      <span className="menu-item__rule" />
                      <span className="menu-item__price">${item.price}</span>
                    </div>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
              {i < MENU.length - 1 && <Divider />}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
