const riskLevels = {
  low: 0.8,
  medium: 1.0,
  high: 1.3,
  critical: 1.6,
};

exports.getRiskFactor = (riskLevel = 'medium') => {
  const normalized = riskLevel.toLowerCase();
  return riskLevels[normalized] || riskLevels.medium;
};

exports.calculatePremium = ({ weeklyEarnings = 10000, workHours = 40, riskLevel = 'medium', riskFactor }) => {
  const baseRate = 0.05;
  const incomeModifier = Math.min(1.2, Math.max(0.6, weeklyEarnings / 20000));
  const hoursModifier = Math.min(1.3, Math.max(0.6, workHours / 40));
  const levelModifier = riskFactor || exports.getRiskFactor(riskLevel);
  const rawPremium = weeklyEarnings * baseRate * incomeModifier * hoursModifier * levelModifier;
  return Math.round(Math.max(150, rawPremium));
};
