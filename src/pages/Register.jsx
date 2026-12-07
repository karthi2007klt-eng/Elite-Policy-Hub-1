import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the checks the Django backend actually enforces (see
// AUTH_PASSWORD_VALIDATORS in settings.py) so users get instant feedback
// instead of finding out only after submitting.
function getPasswordIssues(password, username, email) {
  const issues = [];
  if (password.length < 8) issues.push('At least 8 characters');
  if (password && /^\d+$/.test(password)) issues.push("Can't be entirely numbers");
  const local = (email.split('@')[0] || '').toLowerCase();
  if (
    password &&
    (password.toLowerCase() === username.toLowerCase() || (local && password.toLowerCase() === local))
  ) {
    issues.push("Can't match your username or email");
  }
  return issues;
}

function passwordStrength(password) {
  if (!password) return { label: '', score: 0 };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Strong'];
  return { label: labels[score], score };
}

export default function Register() {
  const { register, openLogin } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const fieldErrors = useMemo(() => {
    const errors = {};

    if (!username) errors.username = 'Username is required.';
    else if (!USERNAME_RE.test(username)) {
      errors.username = '3-20 characters: letters, numbers, and underscores only.';
    }

    if (!email) errors.email = 'Email is required.';
    else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';

    const passwordIssues = getPasswordIssues(password, username, email);
    if (!password) errors.password = 'Password is required.';
    else if (passwordIssues.length) errors.password = passwordIssues[0];

    if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.';
    else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match.';

    return errors;
  }, [username, email, password, confirmPassword]);

  const isValid = Object.keys(fieldErrors).length === 0;
  const strength = passwordStrength(password);

  const markTouched = (field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setTouched({ username: true, email: true, password: true, confirmPassword: true });

    if (!isValid) return;

    setLoading(true);
    try {
      await register(username.trim(), email.trim(), password);
      navigate('/dashboard');
    } catch (err) {
      // Surfaces backend errors we can't fully predict client-side, e.g.
      // "That username is already taken." or a common-password rejection.
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginInstead = () => {
    navigate('/');
    openLogin();
  };

  return (
    <section className="section admin-login-section">
      <div className="container admin-login-container">
        <div className="login-card admin-login-card register-card">
          <h3>Create Your Account</h3>
          <p className="admin-login-subtitle">
            Join Elite Policy Hub to manage your policies and claims online.
          </p>

          {serverError && <p className="admin-login-error">{serverError}</p>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="reg-username">Username</label>
              <input
                id="reg-username"
                type="text"
                autoComplete="username"
                placeholder="e.g. jane_doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => markTouched('username')}
                aria-invalid={touched.username && !!fieldErrors.username}
                aria-describedby="reg-username-error"
              />
              {touched.username && fieldErrors.username && (
                <span className="field-error" id="reg-username-error">{fieldErrors.username}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => markTouched('email')}
                aria-invalid={touched.email && !!fieldErrors.email}
                aria-describedby="reg-email-error"
              />
              {touched.email && fieldErrors.email && (
                <span className="field-error" id="reg-email-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="reg-password">Password</label>
              <div className="password-input">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => markTouched('password')}
                  aria-invalid={touched.password && !!fieldErrors.password}
                  aria-describedby="reg-password-error"
                />
                <button
                  type="button"
                  className="show-password-toggle"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {password && (
                <div className={`password-strength strength-${strength.score}`}>
                  <div className="password-strength-bar">
                    <span style={{ width: `${(strength.score / 5) * 100}%` }} />
                  </div>
                  <span className="password-strength-label">{strength.label}</span>
                </div>
              )}
              {touched.password && fieldErrors.password && (
                <span className="field-error" id="reg-password-error">{fieldErrors.password}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="reg-confirm-password">Confirm Password</label>
              <input
                id="reg-confirm-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => markTouched('confirmPassword')}
                aria-invalid={touched.confirmPassword && !!fieldErrors.confirmPassword}
                aria-describedby="reg-confirm-password-error"
              />
              {touched.confirmPassword && fieldErrors.confirmPassword && (
                <span className="field-error" id="reg-confirm-password-error">
                  {fieldErrors.confirmPassword}
                </span>
              )}
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="admin-login-link">
            Already have an account?{' '}
            <button type="button" className="link-btn" onClick={handleLoginInstead}>
              Log in
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
