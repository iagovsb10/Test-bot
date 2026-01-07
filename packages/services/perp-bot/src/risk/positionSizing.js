function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function calculatePositionSize({ balanceUsd, maxPositionUsd, leverage }) {
  const raw = balanceUsd * leverage * 0.1;
  return clamp(raw, 0, maxPositionUsd);
}

module.exports = { calculatePositionSize };
