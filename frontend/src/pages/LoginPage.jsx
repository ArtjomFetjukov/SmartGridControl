import { useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const initialForm = { name: '', email: '', password: '' };

export default function LoginPage() {
  const [authMode, setAuthMode] = useState('login');
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const { login } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const path = authMode === 'login' ? '/auth/login' : '/auth/register';
      const response = await api.post(path, form);
      login(response.data.token);
    } catch (submissionError) {
      setError(submissionError.response?.data?.message || 'Authentication failed');
    }
  }

  function updateField(field) {
    return event => setForm(current => ({ ...current, [field]: event.target.value }));
  }

  return (
    <main className="auth-shell">
      <section className="card auth-card narrow">
        <div className="section-label">Smart Grid Control Center</div>
        <h1>Nutika Elektrivõrgu Juhtimiskeskus</h1>
        <p className="muted">
          Nord Pool price automation dashboard for controlling devices, tracking savings, and watching live price updates.
        </p>

        <form className="stack" onSubmit={handleSubmit}>
          {authMode === 'register' && (
            <input placeholder="Name" value={form.name} onChange={updateField('name')} />
          )}
          <input placeholder="Email" value={form.email} onChange={updateField('email')} />
          <input placeholder="Password" type="password" value={form.password} onChange={updateField('password')} />
          <button type="submit">{authMode === 'login' ? 'Login' : 'Register'}</button>
        </form>

        {error && <div className="error-banner">{error}</div>}

        <button
          type="button"
          className="ghost-button"
          onClick={() => setAuthMode(current => (current === 'login' ? 'register' : 'login'))}
        >
          {authMode === 'login' ? 'Create account' : 'Back to login'}
        </button>
      </section>
    </main>
  );
}