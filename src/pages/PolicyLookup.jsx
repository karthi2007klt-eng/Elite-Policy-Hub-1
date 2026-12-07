import { useState } from 'react';
import { findPolicy } from '../data/policyLookupData';
import { useAuth } from '../context/AuthContext';

const TYPE_LABELS = {
  HEALTH: 'Health Insurance',
  AUTO: 'Auto Insurance',
  LIFE: 'Life Insurance',
  PROPERTY: 'Property Insurance',
  TRAVEL: 'Travel Insurance',
};

function formatCurrency(amount) {
  return `\u20B9${Number(amount).toLocaleString('en-IN')}`;
}

function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function capitalize(text) {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// There is no payment table in the backend, so months paid is worked out from
// the policy start date up to today (never beyond the end date).
function monthsPaidSoFar(startIso, endIso) {
  const start = new Date(startIso);
  const end = new Date(Math.min(Date.now(), new Date(endIso).getTime()));
  if (isNaN(start) || isNaN(end) || end < start) return 0;
  let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(months, 0);
}

// Turns a real policy from the Django API into the shape this page displays.
function toResult(policy, claims, holderName) {
  const policyClaims = claims.filter((c) => c.policy === policy.id);
  const claimedAmount = policyClaims
    .filter((c) => c.status === 'APPROVED' || c.status === 'SETTLED')
    .reduce((sum, c) => sum + Number(c.amount_approved ?? c.amount_claimed), 0);
  const pendingAmount = policyClaims
    .filter((c) => c.status === 'SUBMITTED' || c.status === 'UNDER_REVIEW')
    .reduce((sum, c) => sum + Number(c.amount_claimed), 0);

  return {
    id: policy.policy_number,
    holderName: holderName || 'You',
    type: TYPE_LABELS[policy.policy_type] || policy.policy_type,
    status: capitalize(policy.status),
    monthlyPremium: Number(policy.premium_amount),
    monthsPaid: monthsPaidSoFar(policy.start_date, policy.end_date),
    sumInsured: Number(policy.coverage_amount),
    claimedAmount,
    pendingAmount,
    renewalDate: formatDate(policy.end_date),
  };
}

export default function PolicyLookup() {
  const { user, policies, claims } = useAuth();
  const [input, setInput] = useState('');
  const [result, setResult] = useState(undefined); // undefined = no search yet, null = not found
  const [searched, setSearched] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = input.trim().toUpperCase();
    const own = policies.find((p) => p.policy_number.toUpperCase() === normalized);
    setResult(own ? toResult(own, claims, user?.name) : findPolicy(input));
    setSearched(input.trim());
  };

  const totalPaid = result ? result.monthlyPremium * result.monthsPaid : 0;
  const claimable = result ? Math.max(result.sumInsured - result.claimedAmount, 0) : 0;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Track Your Policy</h1>
          <p>Enter your policy number to see how much you've paid and how much you can still claim.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="policy-lookup-form" onSubmit={handleSubmit}>
            <label>
              Policy Number
              <input
                type="text"
                placeholder={policies.length ? `e.g. ${policies[0].policy_number}` : 'e.g. POL-100234'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn">Check Policy</button>
          </form>

          {user && policies.length > 0 ? (
            <p className="lookup-hint">
              Your policies: {policies.map((p) => p.policy_number).join(', ')}
            </p>
          ) : (
            <p className="lookup-hint">
              {user
                ? 'No policies are linked to your account yet. '
                : 'Log in to look up your own policies. '}
              Try a sample number: POL-100234, POL-100587, POL-100912, POL-200145, POL-200378, POL-200556
            </p>
          )}

          {result === null && (
            <p className="lookup-not-found">
              No policy found for "{searched}". Please check the number and try again, or{' '}
              <a href="mailto:info@elitepolicyhub.example">contact support</a>.
            </p>
          )}

          {result && (
            <div className="policy-result">
              <div className="policy-result-header">
                <div>
                  <h2>{result.id}</h2>
                  <p>{result.type} &mdash; {result.holderName}</p>
                </div>
                <span className={`status-pill ${result.status.toLowerCase()}`}>{result.status}</span>
              </div>

              <div className="policy-result-grid">
                <div className="policy-stat">
                  <span className="policy-stat-label">Monthly Premium</span>
                  <span className="policy-stat-value">{formatCurrency(result.monthlyPremium)}</span>
                </div>
                <div className="policy-stat">
                  <span className="policy-stat-label">Premiums Paid</span>
                  <span className="policy-stat-value">{result.monthsPaid} months</span>
                </div>
                <div className="policy-stat">
                  <span className="policy-stat-label">Total Amount Paid</span>
                  <span className="policy-stat-value">{formatCurrency(totalPaid)}</span>
                </div>
                <div className="policy-stat">
                  <span className="policy-stat-label">Sum Insured</span>
                  <span className="policy-stat-value">{formatCurrency(result.sumInsured)}</span>
                </div>
                <div className="policy-stat">
                  <span className="policy-stat-label">Already Claimed</span>
                  <span className="policy-stat-value">{formatCurrency(result.claimedAmount)}</span>
                </div>
                <div className="policy-stat highlight">
                  <span className="policy-stat-label">You Can Still Claim</span>
                  <span className="policy-stat-value">{formatCurrency(claimable)}</span>
                </div>
              </div>

              <p className="policy-result-footer">Renewal Date: {result.renewalDate}</p>
              {result.pendingAmount > 0 && (
                <p className="policy-result-footer">
                  Claims under review ({formatCurrency(result.pendingAmount)}) are not counted until approved.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
