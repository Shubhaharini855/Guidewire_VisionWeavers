const pool = require('../db');
const { calculatePremium, getRiskFactor } = require('../utils/premiumCalculator');

exports.getPolicyDetails = async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, email, work_category AS "workCategory", platform, risk_level AS "riskLevel" FROM users WHERE id = $1',
      [req.user.id]
    );

    if (!rows[0]) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const user = rows[0];
    const premium = calculatePremium({ weeklyEarnings: 12800, workHours: 38, riskLevel: user.riskLevel });

    res.json({
      policy: {
        planName: 'Gig Shield Weekly',
        premiumAmount: premium,
        coverage: 'Income loss protection for delivery and gig work due to weather and environmental disruption',
        validity: '7 days',
        activeCoverage: true,
        riskLevel: user.riskLevel || 'medium',
        supportedPlatform: user.platform,
        startDate: '2026-04-04',
        expiryDate: '2026-04-11',
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Unable to fetch policy details' });
  }
};

exports.estimatePremium = (req, res) => {
  const { weeklyEarnings, workHours, riskFactor, riskLevel } = req.body;
  if (!weeklyEarnings || !workHours) {
    return res.status(400).json({ msg: 'weeklyEarnings and workHours are required' });
  }

  const premium = calculatePremium({
    weeklyEarnings: Number(weeklyEarnings),
    workHours: Number(workHours),
    riskFactor: riskFactor ? Number(riskFactor) : getRiskFactor(riskLevel),
  });

  res.json({ premium, factors: { weeklyEarnings, workHours, riskFactor: riskFactor || riskLevel || 'medium' } });
};

exports.getTriggers = (req, res) => {
  res.json({
    triggers: [
      { type: 'Weather', name: 'Heavy rain', status: 'Active', impact: 'High', zone: 'East Bengaluru' },
      { type: 'AQI', name: 'PM2.5', status: 'Moderate', impact: 'Medium', zone: 'Central Bengaluru' },
      { type: 'Alert', name: 'Municipal strike', status: 'Watch', impact: 'Low', zone: 'South Bengaluru' },
    ],
    timestamp: new Date().toISOString(),
  });
};

exports.getClaimsStatus = (req, res) => {
  res.json({
    claims: [
      { id: 1024, amount: 2400, status: 'Processing', lossReason: 'Rain disruption', submittedOn: '2026-04-03T07:50:00Z' },
      { id: 1012, amount: 1680, status: 'Paid', lossReason: 'High AQI', submittedOn: '2026-03-28T09:15:00Z', paidOn: '2026-03-29T14:30:00Z' },
    ],
    payoutHistory: [
      { date: '2026-03-29', amount: 1680, status: 'Success', transactionId: 'TXN3456' },
    ],
  });
};
