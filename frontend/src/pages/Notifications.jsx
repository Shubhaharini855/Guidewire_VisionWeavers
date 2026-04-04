export default function NotificationsPage({ token }) {
  const notifications = [
    { title: 'Policy activated', message: 'Your weekly coverage is live.' },
    { title: 'AQI alert', message: 'High pollution levels detected in your zone.' },
    { title: 'Payout scheduled', message: 'Your claim is being processed.' },
  ];

  return (
    <div className="page-card">
      <h1>Notifications</h1>
      <div className="notification-list">
        {notifications.map((item, index) => (
          <div key={index} className="notification-item">
            <strong>{item.title}</strong>
            <p>{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
