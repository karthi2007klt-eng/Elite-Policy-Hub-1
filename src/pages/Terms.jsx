const sections = [
  { title: '1. Use of Website', body: 'Only legal and proper use is allowed.' },
  { title: '2. Information Accuracy', body: 'We try to keep all insurance details updated but changes may occur.' },
  { title: '3. Responsibility', body: 'Users must provide correct details while applying.' },
  { title: '4. Updates', body: 'Terms may change anytime without notice.' },
];

export default function Terms() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Terms and Conditions</h1>
          <p>
            By using our website, you agree to comply with our rules, policies, and legal
            guidelines governing access, services, and content usage.
          </p>
        </div>
      </section>

      <div className="container">
        {sections.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
