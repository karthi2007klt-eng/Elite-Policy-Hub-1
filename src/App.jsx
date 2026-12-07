import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import AccountLayout from './components/AccountLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Claims from './pages/Claims';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import PolicyLookup from './pages/PolicyLookup';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/account/Dashboard';
import MyPolicies from './pages/account/MyPolicies';
import ClaimHistory from './pages/account/ClaimHistory';
import Profile from './pages/account/Profile';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <AdminAuthProvider>
        <ThemeProvider>
          <ScrollToTopOnNavigate />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/claims" element={<Claims />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/policy-lookup" element={<PolicyLookup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <AccountLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="policies" element={<MyPolicies />} />
                <Route path="claims" element={<ClaimHistory />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              <Route path="/admin-login" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                }
              />
            </Routes>
          </Layout>
        </ThemeProvider>
      </AdminAuthProvider>
    </AuthProvider>
  );
}
