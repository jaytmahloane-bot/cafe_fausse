import PlaceholderImage from '../components/PlaceholderImage'
import './AboutUs.css'

function AboutUs() {
  return (
    <div className="container section about-page">
      <div className="section-title">
        <span className="eyebrow">Our Story</span>
        <h1>About Café Fausse</h1>
      </div>

      <div className="about-intro">
        <p>
          Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez,
          Café Fausse blends traditional Italian flavors with modern
          culinary innovation. Our mission is to provide an unforgettable
          dining experience that reflects both quality and creativity.
        </p>
        <p>
          Every dish on our menu is crafted with locally sourced ingredients,
          honoring the techniques of classic Italian cooking while embracing
          bold, contemporary ideas. From the moment you walk through our
          doors, we want you to feel that same passion for excellent food
          and unforgettable dining.
        </p>
      </div>

      <div className="founders-grid">
        <div className="founder-card">
          <PlaceholderImage seed="chef-antonio" width={500} height={500} alt="Chef Antonio Rossi" />
          <h3>Chef Antonio Rossi</h3>
          <p>
            A classically trained chef with decades of experience across
            Italy's finest kitchens, Antonio leads Café Fausse's culinary
            vision — pairing time-honored recipes with a modern touch.
          </p>
        </div>
        <div className="founder-card">
          <PlaceholderImage seed="maria-lopez" width={500} height={500} alt="Maria Lopez" />
          <h3>Maria Lopez</h3>
          <p>
            Maria brings her hospitality expertise to every corner of Café
            Fausse, ensuring guests receive warm, attentive service from
            reservation to dessert.
          </p>
        </div>
      </div>

      <div className="about-commitment">
        <h2>Our Commitment</h2>
        <p>
          We believe unforgettable dining starts with excellent food and
          locally sourced ingredients. Our relationships with regional
          farmers and purveyors let us bring the freshest seasonal produce,
          meats, and seafood to your table — prepared with care, and served
          with pride.
        </p>
      </div>
    </div>
  )
}

export default AboutUs
