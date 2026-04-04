export default function TriggersPage() {
  return (
    <div className="page-card">
      <h1>Trigger Monitoring</h1>
      <div className="trigger-list">
        <div className="trigger-item active">
          <strong>Heavy rainfall</strong>
          <span>East Bengaluru</span>
          <p>Impact: High • Status: Active</p>
        </div>
        <div className="trigger-item warning">
          <strong>PM2.5 AQI</strong>
          <span>Central Bengaluru</span>
          <p>Impact: Medium • Status: Watch</p>
        </div>
        <div className="trigger-item info">
          <strong>Local strike</strong>
          <span>South Bengaluru</span>
          <p>Impact: Low • Status: Alert</p>
        </div>
      </div>
      <p className="hint-text">These real-time triggers affect your coverage and payout eligibility.</p>
    </div>
  );
}
