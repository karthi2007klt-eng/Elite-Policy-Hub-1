import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const accountLinks = [
  { to: '/dashboard', label: 'Dashboard', end: true },
  { to: '/dashboard/policies', label: 'My Policies' },
  { to: '/dashboard/claims', label: 'Claim History' },
  { to: '/dashboard/profile', label: 'Profile' },
];

export default function AccountLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <section className="section account-section">
      <div className="container account-layout">
        <aside className="account-sidebar">
          <div className="account-user">
            <div className="account-avatar">{user?.name?.[0] ?? '?'}</div>
            <div>
              <p className="account-name">{user?.name}</p>
              <p className="account-email">{user?.email}</p>
            </div>
          </div>
          <nav className="account-nav">
            {accountLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `account-nav-link${isActive ? ' active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
            <button className="account-nav-link logout" onClick={handleLogout} type="button">
              Logout
            </button>
          </nav>
        </aside>
        <div className="account-content">
          <Outlet />
        </div>
      </div>
    </section>
  );
}
