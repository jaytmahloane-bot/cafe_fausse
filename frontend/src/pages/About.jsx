import React from "react";
import Divider from "../components/Divider";
import "../styles/about.css";

const FOUNDERS = [
  {
    name: "Chef Antonio Rossi",
    role: "Executive Chef & Co-Founder",
    bio: "Trained in Bologna and Florence, Antonio built Café Fausse's kitchen around a simple idea: let quality ingredients speak for themselves. Every dish on the menu passes through his hands before it reaches yours.",
    image:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Maria Lopez",
    role: "Restaurateur & Co-Founder",
    bio: "Maria oversees the dining room and the relationships behind it — from the farms that supply the kitchen to the regulars who've had the same table for over a decade.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--color-gold-soft)" }}>
            About Us
          </span>
          <h1>Sixteen years at the same address.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container about__history">
          <div className="grid-2">
            <div>
              <span className="eyebrow">Our Story</span>
              <h2>Founded in 2010</h2>
              <p>
                Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez,
                Café Fausse blends traditional Italian flavors with modern culinary
                innovation. Our mission is to provide an unforgettable dining
                experience that reflects both quality and creativity.
              </p>
              <p>
                Every plate is built on locally sourced ingredients and a
                kitchen philosophy that hasn't changed since day one: cook
                honestly, serve generously, and never rush a good meal.
              </p>
            </div>
            <div className="about__history-media">
              <img
                src="/images/gallery-cafe-interior.webp"
                alt="The dining room at Café Fausse"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="home__intro">
            <span className="eyebrow">The People</span>
            <h2>Meet the founders</h2>
          </div>
          <Divider />
          <div className="grid-2 about__founders">
            {FOUNDERS.map((f) => (
              <div className="about__founder card" key={f.name}>
                <img src={f.image} alt={f.name} />
                <div>
                  <h3>{f.name}</h3>
                  <span className="about__founder-role">{f.role}</span>
                  <p>{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
