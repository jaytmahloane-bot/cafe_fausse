import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h3>Café Fausse</h3>
          <p>1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
          <p>(202) 555-4567</p>
          <p>Mon–Sat: 5:00 PM – 11:00 PM</p>
          <p>Sunday: 5:00 PM – 9:00 PM</p>
        </div>

        <nav className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/reservations">Reservations</Link>
          <Link to="/about">About Us</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} Café Fausse. All rights reserved.</p>
    </footer>
  )
}

export default Footer
