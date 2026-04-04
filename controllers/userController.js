const pool = require('../db');

exports.getProfile = async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, email, work_category AS "workCategory", platform, risk_level AS "riskLevel" FROM users WHERE id = $1',
      [req.user.id]
    );

    if (!rows[0]) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({ profile: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Unable to fetch profile' });
  }
};

exports.getActivity = async (req, res) => {
  res.json({
    activity: {
      weeklyEarnings: 12800,
      workHours: 38,
      completedDeliveries: 42,
      status: 'Active',
      lastUpdated: new Date().toISOString(),
      dailyBreakdown: [
        { day: 'Monday', earnings: 2100, hours: 6 },
        { day: 'Tuesday', earnings: 2200, hours: 7 },
        { day: 'Wednesday', earnings: 1800, hours: 6 },
        { day: 'Thursday', earnings: 1900, hours: 6 },
        { day: 'Friday', earnings: 2800, hours: 8 },
      ],
    },
  });
};

exports.getNotifications = async (req, res) => {
  res.json({
    notifications: [
      { id: 1, title: 'Policy activated', description: 'Your weekly income protection is now active.', type: 'policy', date: '2026-04-04T08:15:00Z' },
      { id: 2, title: 'AQI alert', description: 'High pollution levels detected in your zone. Coverage risk is updated.', type: 'alert', date: '2026-04-04T09:30:00Z' },
      { id: 3, title: 'Payout scheduled', description: 'Your claim will be reviewed and processed within 24 hours.', type: 'payout', date: '2026-04-03T18:45:00Z' },
    ],
  });
};
