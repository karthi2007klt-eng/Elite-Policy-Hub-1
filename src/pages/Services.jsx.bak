import lifeImg from '../assets/images/services/LIFE.jpeg';
import healthImg from '../assets/images/services/HEALTH.jpeg';
import carImg from '../assets/images/services/CAR.png';
import bikeImg from '../assets/images/services/BIKE.png';
import homeImg from '../assets/images/services/HOME.png';
import travelImg from '../assets/images/services/TRAVEL.jpeg';

const services = [
  { img: lifeImg, alt: 'Life Insurance', title: 'Life Insurance', desc: "Financial protection for your loved ones." },
  { img: healthImg, alt: 'Health Insurance', title: 'Health Insurance', desc: 'Comprehensive medical coverage and cashless hospitalization.' },
  { img: carImg, alt: 'Car Insurance', title: 'Car Insurance', desc: 'Coverage for accidents, theft, and damage.' },
  { img: bikeImg, alt: 'Bike Insurance', title: 'Bike Insurance', desc: 'Affordable protection for two-wheelers.' },
  { img: homeImg, alt: 'Home Insurance', title: 'Home Insurance', desc: 'Safeguard your home and valuables.' },
  { img: travelImg, alt: 'Travel Insurance', title: 'Travel Insurance', desc: 'Travel with confidence and peace of mind.' },
];

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Insurance Services</h1>
          <p>Explore our range of protection plans.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards">
            {services.map((s) => (
              <article className="card" key={s.title}>
                <img src={s.img} alt={s.alt} />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
