export default function ClaimsPage() {
  return (
    <div className="page-card">
      <h1>Claims & Payouts</h1>
      <div className="claim-panel">
        <h2>Recent claim</h2>
        <p>Status: <strong>Processing</strong></p>
        <p>Amount: <strong>₹2,400</strong></p>
        <p>Reason: Rain disruption</p>
      </div>
      <div className="history-box">
        <h3>Transaction history</h3>
        <ul>
          <li>29 Mar 2026 - ₹1,680 - Paid</li>
          <li>12 Mar 2026 - ₹1,200 - Paid</li>
          <li>05 Mar 2026 - ₹800 - Under review</li>
        </ul>
      </div>
    </div>
  );
}
