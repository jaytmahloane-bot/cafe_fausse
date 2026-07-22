import React from "react";
import { Link } from "react-router-dom";
import Newsletter from "./Newsletter";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <span className="footer__brand">Café Fausse</span>
          <p>1234 Culinary Ave, Suite 100<br />Washington, DC 20002</p>
          <p>(202) 555-4567</p>
          <p>
            Mon–Sat: 5:00 PM – 11:00 PM<br />
            Sunday: 5:00 PM – 9:00 PM
          </p>
        </div>

        <div className="footer__col">
          <span className="footer__heading">Explore</span>
          <nav className="footer__nav">
            <Link to="/menu">Menu</Link>
            <Link to="/reservations">Reservations</Link>
            <Link to="/about">About Us</Link>
            <Link to="/gallery">Gallery</Link>
          </nav>
        </div>

        <div className="footer__col footer__col--newsletter">
          <span className="footer__heading">Stay in Touch</span>
          <p>Seasonal menus, events, and a table when you need one.</p>
          <Newsletter compact />
        </div>
      </div>
      <div className="footer__base">
        <span>© {new Date().getFullYear()} Café Fausse. All rights reserved.</span>
      </div>
    </footer>
  );
}
