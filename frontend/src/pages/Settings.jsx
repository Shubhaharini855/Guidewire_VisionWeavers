import { useState } from 'react';

export default function SettingsPage() {
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="page-card">
      <h1>Settings</h1>
      <div className="settings-grid">
        <label>
          Language
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option>English</option>
            <option>Hindi</option>
            <option>Kannada</option>
          </select>
        </label>
        <label className="toggle-label">
          Enable notifications
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
        </label>
      </div>
      <p className="hint-text">Your preferences are saved locally in the browser.</p>
    </div>
  );
}
