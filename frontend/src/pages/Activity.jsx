export default function ActivityPage() {
  return (
    <div className="page-card">
      <h1>Activity Tracking</h1>
      <div className="activity-grid">
        <div className="activity-card">
          <h2>Weekly earnings</h2>
          <p>₹12,800</p>
        </div>
        <div className="activity-card">
          <h2>Work hours</h2>
          <p>38 hrs</p>
        </div>
        <div className="activity-card">
          <h2>Deliveries</h2>
          <p>42 completed</p>
        </div>
      </div>
      <div className="timeline-box">
        <h3>Recent activity</h3>
        <ul>
          <li>09:00 - Started shift in East Bengaluru</li>
          <li>11:20 - Heavy rain detected, activity slowed</li>
          <li>12:40 - Completed 3 orders</li>
          <li>15:30 - AQI alert issued, coverage updated</li>
        </ul>
      </div>
    </div>
  );
}
