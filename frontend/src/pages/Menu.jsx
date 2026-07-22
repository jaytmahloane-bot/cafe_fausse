import { menu } from '../data/menu'
import './Menu.css'

function Menu() {
  return (
    <div className="container section menu-page">
      <div className="section-title">
        <span className="eyebrow">Our Menu</span>
        <h1>What We're Serving</h1>
        <p>A seasonal selection of Italian-inspired dishes, made with locally sourced ingredients.</p>
      </div>

      {menu.map((category) => (
        <div className="menu-category" key={category.category}>
          <h2>{category.category}</h2>
          <ul className="menu-items">
            {category.items.map((item) => (
              <li className="menu-item" key={item.name}>
                <div className="menu-item-header">
                  <h3>{item.name}</h3>
                  <span className="menu-item-price">${item.price.toFixed(2)}</span>
                </div>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default Menu
