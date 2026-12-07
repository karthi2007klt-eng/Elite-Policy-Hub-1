import { useState } from 'react';

const faqs = [
  { q: 'What is Elite Policy?', a: 'Elite Policy is an insurance service platform.' },
  { q: 'How do I apply?', a: 'Fill the form and our agent will contact you.' },
  { q: 'Is my data safe?', a: 'Yes, we use secure encryption.' },
  { q: 'Can I cancel policy?', a: 'Yes, based on policy rules.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Frequently Asked Questions (FAQ)</h1>
          <p>Find quick answers to common queries about our services, policies, and support all in one place.</p>
        </div>
      </section>

      <div className="container">
        {faqs.map((item, index) => (
          <div className="faq-item" key={item.q}>
            <div className="question" onClick={() => toggle(index)}>
              {item.q}
            </div>
            <div className="answer" style={{ display: openIndex === index ? 'block' : 'none' }}>
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
