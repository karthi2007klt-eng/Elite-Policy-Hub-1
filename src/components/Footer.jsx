import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>ELITE POLICY HUB</h4>
          <p>Protecting your future with confidence.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/about">About</Link>
          <br />
          <Link to="/services">Services</Link>
          <br />
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Phone: +91 98765 43210</p>
          <p>Email: info@elitepolicyhub.example</p>
        </div>
      </div>
      <p className="copyright">
        © ELITE POLICY HUB 2026 . All rights reserved. &nbsp;·&nbsp;
        <Link to="/admin-login">Admin Login</Link>
      </p>
    </footer>
  );
}
