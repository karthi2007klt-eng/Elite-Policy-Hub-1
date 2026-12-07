import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchMyPolicies, createClaim, uploadClaimDocument } from '../api/customerApi';

export default function Claims() {
  const formRef = useRef(null);
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState('No file selected');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [myPolicies, setMyPolicies] = useState([]);
  const [loadingPolicies, setLoadingPolicies] = useState(false);

  const { user, token, openLogin } = useAuth();

  useEffect(() => {
    if (!user || !token) return;
    let cancelled = false;

    setLoadingPolicies(true);
    fetchMyPolicies(token, user.id)
      .then((data) => {
        if (!cancelled) setMyPolicies(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadingPolicies(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, token]);

  const handleFileChange = (e) => {
    const files = e.target.files;
    setFileName(files && files.length ? `Selected: ${files[0].name}` : 'No file selected');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (myPolicies.length === 0) {
      setError('No policy is linked to your account, so a claim cannot be filed yet.');
      return;
    }

    const form = formRef.current;
    const policyId = myPolicies[0].id; // auto-use the account's first (or only) policy
    const claimType = form.type.value;
    const details = form.details.value;
    const incidentDate = form.incidentDate.value;
    const amountClaimed = form.amount.value;
    const file = fileInputRef.current?.files?.[0];

    setSubmitting(true);
    try {
      const claim = await createClaim(token, {
        policy: policyId,
        title: `${claimType} Claim`,
        description: details,
        incident_date: incidentDate,
        amount_claimed: amountClaimed,
      });

      if (file) {
        await uploadClaimDocument(token, claim.id, file);
      }

      setSuccess(true);
      form.reset();
      setFileName('No file selected');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>File a Claim</h1>
          <p>Submit your claim request quickly and securely.</p>
          <p>
            Not sure how much you can claim? <Link to="/policy-lookup">Check your policy details</Link> first.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!user && (
            <div className="login-card admin-login-card" style={{ position: 'static', margin: '0 auto' }}>
              <h3>Please log in to file a claim</h3>
              <p className="admin-login-subtitle">
                Claims are linked to your account and your real policies, so you'll need to sign in first.
              </p>
              <button type="button" className="btn" onClick={openLogin}>
                Log In
              </button>
            </div>
          )}

          {user && (
            <form className="claim-form" ref={formRef} onSubmit={handleSubmit}>
              <p className="file-name" style={{ marginBottom: 16 }}>
                Filing as: <strong>{user.name}</strong> ({user.email})
              </p>

              {error && <p className="admin-login-error">{error}</p>}
              {success && <p className="success">Claim submitted successfully.</p>}

              {!loadingPolicies && myPolicies.length === 0 && (
                <p className="admin-login-error">
                  No policy is linked to your account yet, so you can't file a claim. Please contact support.
                </p>
              )}

              <div className="form-grid">
                <label>
                  Claim Type
                  <select name="type" required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Health</option>
                    <option>Vehicle</option>
                    <option>Life</option>
                    <option>Travel</option>
                    <option>Home</option>
                  </select>
                </label>
                <label>
                  Incident Date
                  <input type="date" name="incidentDate" required />
                </label>
              </div>

              <div className="form-grid">
                <label>
                  Estimated Claim Amount (₹)
                  <input type="number" name="amount" min="0" step="0.01" required />
                </label>
              </div>

              <label>
                Claim Details
                <textarea name="details" rows={5} required />
              </label>
              <label>
                Supporting Document
                <input type="file" name="document" ref={fileInputRef} onChange={handleFileChange} />
              </label>
              <p className="file-name">{fileName}</p>

              <button type="submit" className="btn" disabled={submitting || loadingPolicies || myPolicies.length === 0}>
                {submitting ? 'Submitting...' : 'Submit Claim'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
