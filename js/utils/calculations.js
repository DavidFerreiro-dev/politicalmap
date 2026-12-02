export function isInRegion(party, region) {
  return Array.isArray(party.region)
    ? party.region.indexOf(region) !== -1
    : party.region === region;
}

export function sumSeats(parties, fieldName) {
  const field = fieldName || 'seats_congress';
  return parties.reduce(function(total, party) {
    return total + (Number(party[field]) || 0);
  }, 0);
}

export function getMajority(totalSeats) {
  return Math.floor(totalSeats / 2) + 1;
}

export function getChartScale(maxSeats) {
  return Math.max(40, Math.ceil((maxSeats + 20) / 40) * 40);
}

export function getChartLayout(width, electionCount) {
  const padding = { left: 50, right: 88, top: 20, bottom: 38 };
  const chartWidth = Math.max(1, width - padding.left - padding.right);
  return {
    padding: padding,
    chartWidth: chartWidth,
    xPosition: function(index) {
      return padding.left + (index / Math.max(1, electionCount - 1)) * chartWidth;
    }
  };
}
