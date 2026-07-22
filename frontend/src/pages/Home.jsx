import React from "react";
import { Link } from "react-router-dom";
import Divider from "../components/Divider";
import "../styles/home.css";

const HIGHLIGHTS = [
  {
    title: "Seasonal Italian",
    body: "Handmade pasta, Adriatic seafood, and wood-fired mains built around what's in season.",
  },
  {
    title: "A Considered Cellar",
    body: "An Italian-leaning wine list curated to complement, not compete with, the kitchen.",
  },
  {
    title: "A Room for Occasions",
    body: "Candlelight, low music, and a dining room designed for long, unhurried evenings.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <img src="/images/home-cafe-fausse.webp" alt="" />
        </div>
        <div className="hero__scrim" />
        <div className="container hero__content">
          <span className="eyebrow" style={{ color: "var(--color-gold-soft)" }}>
            Washington, DC · Est. 2010
          </span>
          <h1>Café Fausse</h1>
          <p className="hero__lede">
            Traditional Italian flavor, made with modern hands, served in the heart
            of the city.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--gold" to="/reservations">
              Reserve a Table
            </Link>
            <Link className="btn btn--outline hero__ghost" to="/menu">
              View Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home__intro">
            <span className="eyebrow">Our Kitchen</span>
            <h2>Food that remembers where it came from.</h2>
            <p>
              Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez,
              Café Fausse blends traditional Italian flavors with modern culinary
              innovation — an unforgettable dining experience built on quality and
              creativity.
            </p>
          </div>
          <Divider />
          <div className="grid-3 home__highlights">
            {HIGHLIGHTS.map((h) => (
              <div className="card home__highlight" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark home__info">
        <div className="container grid-2">
          <div>
            <span className="eyebrow" style={{ color: "var(--color-gold)" }}>
              Visit Us
            </span>
            <h2>Find your table.</h2>
            <p>1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
            <p>(202) 555-4567</p>
            <p>
              Monday – Saturday: 5:00 PM – 11:00 PM
              <br />
              Sunday: 5:00 PM – 9:00 PM
            </p>
            <Link className="btn btn--gold" to="/reservations">
              Book Now
            </Link>
          </div>
          <div className="home__info-media">
            <img
              src="/images/gallery-cafe-interior.webp"
              alt="Candlelit dining room at Café Fausse"
            />
          </div>
        </div>
      </section>
    </>
  );
}
