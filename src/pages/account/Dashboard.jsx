import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { user, policies, claims } = useAuth();
  const pendingClaims = claims.filter((c) => c.status === 'Pending').length;

  return (
    <div>
      <h1>Welcome back, {user.name.split(' ')[0]}</h1>
      <p>Here's a quick snapshot of your account.</p>

      <div className="cards dashboard-summary">
        <article className="card">
          <div className="icon">📄</div>
          <h3>{policies.length}</h3>
          <p>Active Policies</p>
        </article>
        <article className="card">
          <div className="icon">🕒</div>
          <h3>{pendingClaims}</h3>
          <p>Pending Claims</p>
        </article>
        <article className="card">
          <div className="icon">✅</div>
          <h3>{claims.length - pendingClaims}</h3>
          <p>Resolved Claims</p>
        </article>
        <article className="card">
          <div className="icon">🗓️</div>
          <h3>{user.memberSince}</h3>
          <p>Member Since</p>
        </article>
      </div>

      <div className="dashboard-quicklinks">
        <h2>Quick Actions</h2>
        <div className="quicklink-row">
          <Link to="/claims" className="btn">File a New Claim</Link>
          <Link to="/dashboard/policies" className="btn secondary">View Policies</Link>
          <Link to="/dashboard/profile" className="btn secondary">Update Profile</Link>
        </div>
      </div>
    </div>
  );
}
