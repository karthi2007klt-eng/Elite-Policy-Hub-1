const sections = [
  {
    title: '1. Information We Collect',
    body: 'We collect basic personal details such as name, email, and phone number when you use our services.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your information is used to provide insurance services, customer support, and updates.',
  },
  {
    title: '3. Data Protection',
    body: 'We use secure systems and encryption to protect your data from unauthorized access.',
  },
  {
    title: '4. Sharing Information',
    body: 'We do not sell your personal data. Information is shared only with trusted service partners.',
  },
  {
    title: '5. Cookies',
    body: 'We use cookies to improve user experience and website performance.',
  },
  {
    title: '6. Your Rights',
    body: 'You can request access, correction, or deletion of your personal data anytime.',
  },
];

export default function Privacy() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>We value your privacy and are committed to protecting your personal information.</p>
        </div>
      </section>

      <section className="container section">
        {sections.map((s) => (
          <div className="policy-box" key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
