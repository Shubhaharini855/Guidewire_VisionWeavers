import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function PremiumPage({ token }) {
  const [form, setForm] = useState({ weeklyEarnings: 12000, workHours: 40, riskLevel: 'medium' });
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const calculate = async (event) => {
    event.preventDefault();
    setError('');
    setResponse(null);

    try {
      const res = await fetch(`${API_URL}/api/policy/premium`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.msg || 'Calculation failed');
        return;
      }
      setResponse(data);
    } catch (err) {
      setError('Unable to reach server');
    }
  };

  return (
    <div className="page-card">
      <h1>Premium Calculator</h1>
      <form className="form-grid" onSubmit={calculate}>
        <label>
          Weekly earnings
          <input name="weeklyEarnings" type="number" value={form.weeklyEarnings} onChange={handleChange} min="1000" required />
        </label>
        <label>
          Work hours
          <input name="workHours" type="number" value={form.workHours} onChange={handleChange} min="1" required />
        </label>
        <label>
          Risk level
          <select name="riskLevel" value={form.riskLevel} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </label>
        <button className="primary-button" type="submit">Estimate premium</button>
      </form>
      {error && <p className="error-text">{error}</p>}
      {response && (
        <div className="result-box">
          <p>Estimated weekly premium: <strong>₹{response.premium}</strong></p>
          <p>Factors: earnings {response.factors.weeklyEarnings}, hours {response.factors.workHours}, risk {response.factors.riskFactor}</p>
        </div>
      )}
    </div>
  );
}
