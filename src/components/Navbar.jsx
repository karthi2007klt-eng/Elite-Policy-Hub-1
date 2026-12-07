import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/images/logo.png';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/claims', label: 'Claims' },
  { to: '/policy-lookup', label: 'Track Policy' },
  { to: '/terms', label: 'Terms' },
  { to: '/faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggleDark } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="Logo" />
          <span>ELITE POLICY HUB</span>
        </div>
        <button
          className="menu-toggle"
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen((o) => !o)}
          type="button"
        >
          &#9776;
        </button>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            id="darkToggle"
            className="icon-btn"
            title="Toggle dark mode"
            onClick={toggleDark}
            type="button"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          {user ? (
            <>
              <NavLink to="/dashboard" className="btn secondary account-link">
                Hi, {user.name.split(' ')[0]}
              </NavLink>
              <button className="btn" onClick={handleLogout} type="button">
                Logout
              </button>
            </>
          ) : (
            <button className="btn secondary" onClick={onLoginClick} type="button">
              Login
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
