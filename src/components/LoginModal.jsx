import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginModal({ open, onClose }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const resetFields = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    resetFields();
  };

  const handleClose = () => {
    resetFields();
    setMode('login');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await login(username, password);
      } else {
        await register(username, email, password);
      }
      resetFields();
      onClose();
      navigate('/dashboard/policies');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) handleClose();
  };

  return (
    <div
      className={`login-modal${open ? ' open' : ''}`}
      aria-hidden={!open}
      onClick={handleBackdropClick}
    >
      <div className="login-card">
        <button
          className="close-btn"
          aria-label="Close login"
          onClick={handleClose}
          type="button"
        >
          &times;
        </button>
        <h3>{mode === 'login' ? 'Customer Login' : 'Create Your Account'}</h3>
        {error && <p className="admin-login-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {mode === 'register' && (
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
          <input
            type="password"
            placeholder="Password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {mode === 'register' && (
            <input
              type="password"
              placeholder="Confirm Password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          )}
          <button type="submit" className="btn" disabled={loading}>
            {loading
              ? mode === 'login' ? 'Signing in...' : 'Creating account...'
              : mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        {mode === 'login' ? (
          <p className="admin-login-link">
            New here?{' '}
            <button type="button" className="link-btn" onClick={() => switchMode('register')}>
              Create an account
            </button>
          </p>
        ) : (
          <p className="admin-login-link">
            Already have an account?{' '}
            <button type="button" className="link-btn" onClick={() => switchMode('login')}>
              Log in
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
