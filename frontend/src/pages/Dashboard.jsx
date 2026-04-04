export default function DashboardPage({ user }) {
  return (
    <div className="page-card">
      <h1>Dashboard</h1>
      <div className="card-grid">
        <div className="status-card">
          <h2>Policy Status</h2>
          <p className="status-active">Active</p>
        </div>
        <div className="status-card">
          <h2>Weekly Earnings</h2>
          <p>₹12,800</p>
        </div>
        <div className="status-card">
          <h2>Risk Level</h2>
          <p>Medium</p>
        </div>
        <div className="status-card">
          <h2>Active Coverage</h2>
          <p>Yes</p>
        </div>
      </div>
      <div className="welcome-panel">
        <h3>Welcome back{user?.name ? `, ${user.name}` : ''}!</h3>
        <p>Use the menu to explore your policy details, premium calculator, and real-time tracking tools.</p>
      </div>
    </div>
  );
}
