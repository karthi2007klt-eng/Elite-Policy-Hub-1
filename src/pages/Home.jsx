import HeroSlider from '../components/HeroSlider';
import Counter from '../components/Counter';
import banner1 from '../assets/images/banners/banner1.png';
import banner2 from '../assets/images/banners/banner2.png';
import banner3 from '../assets/images/banners/banner3.png';
import lifeImg from '../assets/images/services/LIFE.jpeg';
import healthImg from '../assets/images/services/HEALTH.jpeg';
import carImg from '../assets/images/services/CAR.png';

const stats = [
  { target: 25000, label: 'Happy Customers' },
  { target: 18000, label: 'Claims Settled' },
  { target: 20, label: 'Years Experience' },
  { target: 98, label: 'Claim Success %' },
];

export default function Home() {
  return (
    <>
      <HeroSlider slides={[banner1, banner2, banner3]} />

      <section className="section">
        <div className="container">
          <h2>About Elite Policy Hub</h2>
          <p>
            We Provide Trusted Insurance Solutions For Life, Health, Travel, Vehicle & Homes.
            Our Mission Is To Make Insurance Simple, Affordable & Accessible.
          </p>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container">
          <h2>Our Insurance Plans</h2>
          <div className="cards">
            <article className="card">
              <img src={lifeImg} alt="Life Insurance" />
              <h3>Life Insurance</h3>
              <p>Secure your family's future.</p>
            </article>
            <article className="card">
              <img src={healthImg} alt="Health Insurance" />
              <h3>Health Insurance</h3>
              <p>Cashless treatment nationwide.</p>
            </article>
            <article className="card">
              <img src={carImg} alt="Car Insurance" />
              <h3>Car Insurance</h3>
              <p>Protect your vehicle from unexpected expenses.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section stats">
        <div className="container stats-grid">
          {stats.map((s) => (
            <Counter key={s.label} target={s.target} label={s.label} />
          ))}
        </div>
      </section>

      <section className="section why-us">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="cards">
            <article className="card">
              <div className="icon">🛡️</div>
              <h3>Trusted Company</h3>
              <p>Reliable protection backed by dedicated support.</p>
            </article>
            <article className="card">
              <div className="icon">📞</div>
              <h3>24/7 Support</h3>
              <p>We're here whenever you need assistance.</p>
            </article>
            <article className="card">
              <div className="icon">💸</div>
              <h3>Affordable Premiums</h3>
              <p>Flexible plans that fit your budget.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="cards">
            <article className="card">
              <p>"The claim process was smooth and transparent."</p>
              <h4>— Priya R.</h4>
            </article>
            <article className="card">
              <p>"Affordable premiums and excellent customer support."</p>
              <h4>— Arun K.</h4>
            </article>
            <article className="card">
              <p>"Highly recommended for family insurance plans."</p>
              <h4>— Meena S.</h4>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
