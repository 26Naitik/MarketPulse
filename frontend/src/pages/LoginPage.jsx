import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_CREDENTIALS, IS_DEMO_MODE_ENABLED } from '../utils/demoData';
import FormInput from '../components/common/FormInput';
import Button from '../components/common/Button';
import AlertBanner from '../components/common/AlertBanner';

export default function LoginPage() {
  const { isAuthenticated, login, demoLogin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const validate = () => {
    const next = {};
    if (!form.email.trim()) next.email = 'Email is required.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });
      navigate('/dashboard');
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Unable to sign in. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setServerError('');
    setForm({
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
    });
    setSubmitting(true);
    try {
      await demoLogin();
      navigate('/dashboard');
    } catch (err) {
      setServerError(err.message || 'Demo login is unavailable.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-900">MarketPulse</h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to your B2B Sales & Marketing workspace
          </p>
        </div>

        <div className="mb-4">
          <AlertBanner
            type="error"
            message={serverError}
            onClose={() => setServerError('')}
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />

          <FormInput
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />

          <Button type="submit" loading={submitting} className="w-full">
            Sign In
          </Button>
        </form>

        {IS_DEMO_MODE_ENABLED && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Demo Login (Local Only)
              </span>
              <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                SAMPLE DATA
              </span>
            </div>
            <p className="mt-1.5 text-xs text-amber-800">
              Explore the dashboard as a Demo Admin without MongoDB. Data shown is local sample data only.
            </p>
            <div className="mt-2 rounded-lg bg-white/80 px-3 py-2 text-xs text-slate-700">
              <p>
                <span className="font-semibold">Email:</span> {DEMO_CREDENTIALS.email}
              </p>
              <p>
                <span className="font-semibold">Password:</span> {DEMO_CREDENTIALS.password}
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              loading={submitting}
              onClick={handleDemoLogin}
              className="mt-3 w-full border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
            >
              Demo Login
            </Button>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-slate-600">
          Do not have an account?{' '}
          <Link to="/register" className="font-medium text-brand-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}
