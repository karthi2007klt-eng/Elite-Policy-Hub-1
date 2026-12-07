import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createMyPolicy } from '../api/customerApi';
import '../styles/addpolicy.css';

const TERM_OPTIONS = [1, 2, 3, 5, 10];

function toISO(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function addYears(iso, years) {
  const [y, m, d] = iso.split('-').map(Number);
  return toISO(new Date(y + years, m - 1, d));
}

export default function AddPolicyModal({ service, onClose }) {
  const { token, addPolicy } = useAuth();
  const navigate = useNavigate();

  const [coverage, setCoverage] = useState('');
  const [premium, setPremium] = useState('');
  const [startDate, setStartDate] = useState(toISO(new Date()));
  const [termYears, setTermYears] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const policy = await createMyPolicy(token, {
        policy_type: service.type,
        coverage_amount: coverage,
        premium_amount: premium,
        start_date: startDate,
        end_date: addYears(startDate, Number(termYears)),
      });
      addPolicy(policy);
      setCreated(policy);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="login-modal open" onClick={handleBackdropClick}>
      <div className="login-card add-policy-card">
        <button className="close-btn" aria-label="Close" onClick={onClose} type="button">
          &times;
        </button>

        {created ? (
          <>
            <h3>Policy added</h3>
            <p className="add-policy-sub">
              Your {service.title} policy number is <strong>{created.policy_number}</strong>. You can look it up on the Track Policy page.
            </p>
            <div className="add-policy-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  onClose();
                  navigate('/dashboard/policies');
                }}
              >
                View My Policies
              </button>
              <button type="button" className="btn add-policy-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </>
        ) : (
          <>
            <h3>Add {service.title}</h3>
            <p className="add-policy-sub">Enter the details for your new policy.</p>
            {error && <p className="admin-login-error">{error}</p>}
            <form onSubmit={handleSubmit}>
              <label>
                Sum insured (&#8377;)
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={coverage}
                  onChange={(e) => setCoverage(e.target.value)}
                  placeholder="e.g. 500000"
                />
              </label>
              <label>
                Monthly premium (&#8377;)
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={premium}
                  onChange={(e) => setPremium(e.target.value)}
                  placeholder="e.g. 1250"
                />
              </label>
              <label>
                Start date
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </label>
              <label>
                Policy term
                <select value={termYears} onChange={(e) => setTermYears(e.target.value)}>
                  {TERM_OPTIONS.map((y) => (
                    <option key={y} value={y}>
                      {y} {y === 1 ? 'year' : 'years'}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Adding...' : 'Add Policy'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
