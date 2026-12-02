import { getChartLayout, getChartScale } from '../utils/calculations.js';

export function getHistoryChartLayout(width, electionCount) {
  return getChartLayout(width, electionCount);
}

export function getHistoryChartScale(maxSeats) {
  return getChartScale(maxSeats);
}
