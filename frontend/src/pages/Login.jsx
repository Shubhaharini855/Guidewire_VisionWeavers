import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function LoginPage({ setToken, setUser }) {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', workCategory: 'delivery', platform: 'Amazon' });
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const path = isRegister ? 'register' : 'login';
    const body = isRegister ? form : { email: form.email, password: form.password };

    try {
      const response = await fetch(`${API_URL}/api/auth/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (!response.ok) {
        setMessage(data.msg || 'Authentication failed');
        return;
      }

      setToken(data.token);
      setUser(data.user);
      setMessage('Success! Redirecting...');
      navigate('/');
    } catch (err) {
      setMessage('Unable to connect to backend.');
    }
  };

  return (
    <div className="page-card">
      <h1>{isRegister ? 'Register' : 'Login'}</h1>
      <form onSubmit={submit} className="form-grid">
        {isRegister && (
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>
        {isRegister && (
          <>
            <label>
              Work category
              <select name="workCategory" value={form.workCategory} onChange={handleChange}>
                <option value="delivery">Delivery</option>
                <option value="rideshare">Ride-share</option>
                <option value="logistics">Logistics</option>
              </select>
            </label>
            <label>
              Platform
              <select name="platform" value={form.platform} onChange={handleChange}>
                <option value="Amazon">Amazon</option>
                <option value="Flipkart">Flipkart</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </>
        )}
        <button className="primary-button" type="submit">{isRegister ? 'Create account' : 'Sign in'}</button>
      </form>
      <p className="message">{message}</p>
      <button className="link-button" onClick={() => { setIsRegister(!isRegister); setMessage(''); }}>
        {isRegister ? 'Already have an account? Login' : 'New user? Register now'}
      </button>
    </div>
  );
}
