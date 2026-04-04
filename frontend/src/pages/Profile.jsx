import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ProfilePage({ token }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    fetch(`${API_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.profile) setProfile(data.profile);
        else setError(data.msg || 'Unable to load profile');
      })
      .catch(() => setError('Unable to reach server'));
  }, [token]);

  return (
    <div className="page-card">
      <h1>User Profile</h1>
      {error && <p className="error-text">{error}</p>}
      {profile ? (
        <div className="profile-grid">
          <div><strong>Name</strong><p>{profile.name}</p></div>
          <div><strong>Email</strong><p>{profile.email}</p></div>
          <div><strong>Category</strong><p>{profile.workCategory}</p></div>
          <div><strong>Platform</strong><p>{profile.platform}</p></div>
          <div><strong>Risk Level</strong><p>{profile.riskLevel}</p></div>
          <div><strong>Account</strong><p>Active</p></div>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}
