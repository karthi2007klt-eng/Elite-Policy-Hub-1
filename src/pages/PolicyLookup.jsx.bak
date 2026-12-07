import { useState } from 'react';
import { findPolicy } from '../data/policyLookupData';

function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function PolicyLookup() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(undefined); // undefined = no search yet, null = not found
  const [searched, setSearched] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const policy = findPolicy(input);
    setResult(policy);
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
                placeholder="e.g. POL-100234"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn">Check Policy</button>
          </form>

          <p className="lookup-hint">
            Try a sample number: POL-100234, POL-100587, POL-100912, POL-200145, POL-200378, POL-200556
          </p>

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
                  <p>{result.type} — {result.holderName}</p>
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
            </div>
          )}
        </div>
      </section>
    </>
  );
}
