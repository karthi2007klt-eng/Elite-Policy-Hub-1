import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AddPolicyModal from '../components/AddPolicyModal';
import lifeImg from '../assets/images/services/LIFE.jpeg';
import healthImg from '../assets/images/services/HEALTH.jpeg';
import carImg from '../assets/images/services/CAR.png';
import bikeImg from '../assets/images/services/BIKE.png';
import homeImg from '../assets/images/services/HOME.png';
import travelImg from '../assets/images/services/TRAVEL.jpeg';

// `type` is the policy type the Django backend stores for that card.
const services = [
  { img: lifeImg, alt: 'Life Insurance', title: 'Life Insurance', type: 'LIFE', desc: "Financial protection for your loved ones." },
  { img: healthImg, alt: 'Health Insurance', title: 'Health Insurance', type: 'HEALTH', desc: 'Comprehensive medical coverage and cashless hospitalization.' },
  { img: carImg, alt: 'Car Insurance', title: 'Car Insurance', type: 'AUTO', desc: 'Coverage for accidents, theft, and damage.' },
  { img: bikeImg, alt: 'Bike Insurance', title: 'Bike Insurance', type: 'AUTO', desc: 'Affordable protection for two-wheelers.' },
  { img: homeImg, alt: 'Home Insurance', title: 'Home Insurance', type: 'PROPERTY', desc: 'Safeguard your home and valuables.' },
  { img: travelImg, alt: 'Travel Insurance', title: 'Travel Insurance', type: 'TRAVEL', desc: 'Travel with confidence and peace of mind.' },
];

export default function Services() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleAdd = (service) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelected(service);
  };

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
                <button type="button" className="btn add-policy-btn" onClick={() => handleAdd(s)}>
                  Add Policy
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && <AddPolicyModal service={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
