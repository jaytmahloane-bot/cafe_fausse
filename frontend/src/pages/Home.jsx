import { Link } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'
import NewsletterSignup from '../components/NewsletterSignup'
import { awards, reviews } from '../data/awardsAndReviews'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <PlaceholderImage seed="cafe-hero" width={1600} height={900} alt="Café Fausse dining room" className="hero-img" />
        <div className="hero-overlay">
          <div className="container hero-content">
            <span className="eyebrow">Fine Dining · Est. 2010</span>
            <h1>Café Fausse</h1>
            <p>
              Traditional Italian flavors, reimagined with modern culinary
              innovation, in the heart of Washington, DC.
            </p>
            <div className="hero-actions">
              <Link to="/reservations" className="btn">Reserve a Table</Link>
              <Link to="/menu" className="btn btn-outline hero-outline">View Menu</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section container info-grid">
        <div className="info-card">
          <h3>Location</h3>
          <p>1234 Culinary Ave, Suite 100, Washington, DC 20002</p>
        </div>
        <div className="info-card">
          <h3>Contact</h3>
          <p>(202) 555-4567</p>
        </div>
        <div className="info-card">
          <h3>Hours</h3>
          <p>Mon–Sat: 5:00 PM – 11:00 PM</p>
          <p>Sunday: 5:00 PM – 9:00 PM</p>
        </div>
      </section>

      <section className="section container">
        <div className="section-title">
          <span className="eyebrow">Recognition</span>
          <h2>Awards &amp; Reviews</h2>
        </div>
        <div className="awards-grid">
          <ul className="awards-list">
            {awards.map((award) => (
              <li key={award.title}>
                <strong>{award.title}</strong> — {award.source ? `${award.source}, ` : ''}
                {award.year}
              </li>
            ))}
          </ul>
          <div className="reviews-list">
            {reviews.map((review) => (
              <blockquote key={review.quote}>
                “{review.quote}”
                <cite>— {review.source}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <NewsletterSignup />
      </section>
    </div>
  )
}

export default Home
