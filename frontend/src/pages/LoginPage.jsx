import { useState } from 'react';
import { useForm } from 'react-hook-form'; // Recommended: npm install react-hook-form
import { useApp, DEMO_ACCOUNTS } from '../context/AppContext.jsx';
import './LoginPage.css';

export default function LoginPage({ navigate }) {
  const { login, currentUser } = useApp();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Use react-hook-form for professional validation and performance
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  const onFormSubmit = async (data) => {
    setError('');
    setIsLoading(true);
    try {
      await new Promise(r => setTimeout(r, 800));
      const res = await login(data.email, data.password);
      if (res.ok) {
        // Redirect based on role
        if (currentUser?.role === 'leader') {
          navigate('leader-dashboard');
        } else {
          navigate('member-dashboard');
        }
      } else {
        setError(res.error || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('A connection error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (acct) => {
    setValue('email', acct.email);
    setValue('password', acct.password);
    setError('');
  };

  return (
    <main className="auth-container">
      {/* Left Side: Branding & Value Prop */}
      <section className="auth-sidebar">
        <div className="brand-identity">
          <div className="brand-logo">✝</div>
          <div className="brand-text">
            <h1>EEAR Kagarama</h1>
            <p>Ecclesiastical Management Suite</p>
          </div>
        </div>

        <figure className="verse-card">
          <blockquote>"I can do all things through Christ who strengthens me."</blockquote>
          <figcaption>— Philippians 4:13</figcaption>
        </figure>

        <ul className="feature-list">
          {['Member Directory', 'Small Groups', 'Prayer Wall', 'Sermon Archive'].map(item => (
            <li key={item} className="feature-item">
              <span className="check-icon">✓</span> {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Right Side: Login Form */}
      <section className="auth-form-section">
        <div className="form-card">
          <header className="form-header">
            <h2>Welcome Back</h2>
            <p>Access your ministry dashboard</p>
          </header>

          <div className="demo-section">
            <span className="section-label">Quick Access</span>
            <div className="demo-grid">
              {DEMO_ACCOUNTS.map(a => (
                <button 
                  key={a.id} 
                  type="button"
                  className={`demo-pill ${a.role}`} 
                  onClick={() => handleQuickLogin(a)}
                >
                  <span className="avatar">{a.avatar}</span>
                  <div className="pill-text">
                    <strong>{a.role === 'leader' ? 'Leader' : 'Member'}</strong>
                    <small>{a.name}</small>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(onFormSubmit)} className="main-form">
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="pastor@church.org"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-msg">{errors.email.message}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                {...register("password", { required: "Password is required" })}
                placeholder="••••••••"
                className={errors.password ? 'input-error' : ''}
              />
              {errors.password && <span className="error-msg">{errors.password.message}</span>}
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? <div className="spinner" /> : 'Sign In'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}