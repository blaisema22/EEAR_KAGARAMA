import { useState } from 'react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    ministry: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    
    // Simulate successful registration
    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="login-root">
        <div className="login-left">
          <div className="login-brand">
            <span className="login-cross">✝</span>
            <div>
              <h1>EEAR Church</h1>
              <p>Management System</p>
            </div>
          </div>
          <blockquote className="login-verse">
            "I can do all things through Christ who strengthens me."
            <cite>— Philippians 4:13</cite>
          </blockquote>
        </div>
        <div className="login-right">
          <div className="login-card">
            <div className="success-message">
              <span className="success-icon">✓</span>
              <h2>Registration Successful!</h2>
              <p>Welcome to EEAR Church family. Please check your email for verification.</p>
              <button className="login-btn" onClick={() => window.location.href = '/login'}>
                Go to Login →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-root">
      <div className="login-left">
        <div className="login-brand">
          <span className="login-cross">✝</span>
          <div>
            <h1>EEAR Church</h1>
            <p>Management System</p>
          </div>
        </div>
        <blockquote className="login-verse">
          "I can do all things through Christ who strengthens me."
          <cite>— Philippians 4:13</cite>
        </blockquote>
        <div className="login-features">
          {['Member Management', 'Small Groups', 'Prayer Requests', 'Announcements', 'Sermons & Documents'].map(f => (
            <div key={f} className="login-feature"><span>✓</span> {f}</div>
          ))}
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Join Our Family</h2>
          <p className="login-sub">Create your church account</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input 
                  id="firstName" 
                  name="firstName" 
                  type="text" 
                  value={formData.firstName} 
                  onChange={handleChange}
                  placeholder="John" 
                  required 
                />
              </div>
              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input 
                  id="lastName" 
                  name="lastName" 
                  type="text" 
                  value={formData.lastName} 
                  onChange={handleChange}
                  placeholder="Doe" 
                  required 
                />
              </div>
            </div>
            
            <div className="field">
              <label htmlFor="email">Email Address</label>
              <input 
                id="email" 
                name="email" 
                type="email" 
                value={formData.email} 
                onChange={handleChange}
                placeholder="you@church.org" 
                required 
              />
            </div>
            
            <div className="field">
              <label htmlFor="phone">Phone Number</label>
              <input 
                id="phone" 
                name="phone" 
                type="tel" 
                value={formData.phone} 
                onChange={handleChange}
                placeholder="(555) 123-4567" 
              />
            </div>
            
            <div className="field">
              <label htmlFor="ministry">Ministry Interest</label>
              <select 
                id="ministry" 
                name="ministry" 
                value={formData.ministry} 
                onChange={handleChange}
              >
                <option value="">Select a ministry...</option>
                <option value="worship">Worship Team</option>
                <option value="youth">Youth Ministry</option>
                <option value="children">Children's Ministry</option>
                <option value="outreach">Outreach</option>
                <option value="usher">Usher Team</option>
                <option value="prayer">Prayer Team</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="field">
              <label htmlFor="password">Password</label>
              <input 
                id="password" 
                name="password" 
                type="password" 
                value={formData.password} 
                onChange={handleChange}
                placeholder="••••••••" 
                required 
              />
            </div>
            
            <div className="field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input 
                id="confirmPassword" 
                name="confirmPassword" 
                type="password" 
                value={formData.confirmPassword} 
                onChange={handleChange}
                placeholder="••••••••" 
                required 
              />
            </div>
            
            {error && <div className="login-error">⚠ {error}</div>}
            
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Create Account →'}
            </button>
            
            <p className="login-footer-text">
              Already have an account? <a href="/login">Sign in</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
