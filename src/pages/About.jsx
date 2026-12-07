import { useEffect, useState } from 'react';

const team = [
  { name: 'Ravi Kumar', role: 'Chief Executive Officer' },
  { name: 'Anita Sharma', role: 'Head of Operations' },
  { name: 'Vikram Patel', role: 'Chief Financial Officer' },
];

export default function About() {
  const [revealed, setRevealed] = useState([]);

  useEffect(() => {
    const timers = team.map((_, index) =>
      setTimeout(() => {
        setRevealed((prev) => [...prev, index]);
      }, 150 * index)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>About Us</h1>
          <p>Building trust through reliable insurance services.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div>
              <h2>Our Mission</h2>
              <p>To make insurance accessible, transparent, and affordable for every family.</p>
            </div>
            <div>
              <h2>Our Vision</h2>
              <p>
                To become the most trusted insurance partner by delivering exceptional service
                and financial security.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section team">
        <div className="container">
          <h2>Leadership Team</h2>
          <div className="cards">
            {team.map((member, index) => (
              <article
                className="card"
                key={member.name}
                style={{
                  transition: 'all .5s ease',
                  opacity: revealed.includes(index) ? 1 : 0,
                  transform: revealed.includes(index) ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
