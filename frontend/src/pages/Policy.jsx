import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function PolicyPage({ token }) {
  const [policy, setPolicy] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    fetch(`${API_URL}/api/policy/details`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.policy) setPolicy(data.policy);
        else setError(data.msg || 'Unable to load policy');
      })
      .catch(() => setError('Unable to reach server'));
  }, [token]);

  return (
    <div className="page-card">
      <h1>Policy Details</h1>
      {error && <p className="error-text">{error}</p>}
      {policy ? (
        <div className="policy-grid">
          <div><strong>Plan</strong><p>{policy.planName}</p></div>
          <div><strong>Premium</strong><p>₹{policy.premiumAmount}</p></div>
          <div><strong>Coverage</strong><p>{policy.coverage}</p></div>
          <div><strong>Validity</strong><p>{policy.validity}</p></div>
          <div><strong>Start</strong><p>{policy.startDate}</p></div>
          <div><strong>Expiry</strong><p>{policy.expiryDate}</p></div>
          <div><strong>Platform</strong><p>{policy.supportedPlatform}</p></div>
          <div><strong>Risk Level</strong><p>{policy.riskLevel}</p></div>
        </div>
      ) : (
        <p>Loading policy...</p>
      )}
    </div>
  );
}
