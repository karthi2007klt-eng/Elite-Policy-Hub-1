import { useRef, useState } from 'react';

export default function Contact() {
  const formRef = useRef(null);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    formRef.current?.reset();
    setMessage('');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you.</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <div>
            <h2>Get in Touch</h2>
            <p>Phone: +91 98765 43210</p>
            <p>Email: info@elitepolicyhub.example</p>
            <p>Address: Eachanari, Coimbatore, Tamil Nadu</p>
          </div>

          <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={5}
                maxLength={500}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
            <div className="form-row">
              <small>{message.length} / 500</small>
            </div>
            <button type="submit" className="btn">Send Message</button>
            {success && <p className="success">Message sent successfully.</p>}
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="map-placeholder">
            <iframe
              title="Elite Policy Hub location"
              src="https://www.google.com/maps?q=Eachanari,Coimbatore,Tamil%20Nadu&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
