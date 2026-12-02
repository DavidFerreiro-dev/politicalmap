import { isInRegion } from '../utils/calculations.js';

export function matchesQuadrantFilter(party, options) {
  if (!options.showJokeParties && options.isJokeParty(party)) return false;
  if (!isInRegion(party, options.region)) return false;
  if (options.filterMode === 'seats' && (options.region === 'esp' || options.region === 'gal')) {
    return party.seats_congress > 0;
  }
  if (options.filterMode === 'estatales' && options.region === 'esp') {
    return options.statewideIds.indexOf(party.id) !== -1;
  }
  if (options.filterMode === 'actuales' && options.region === 'esp') {
    return options.historicalIds.indexOf(party.id) === -1;
  }
  if (options.filterMode === 'rep2' && options.region === 'esp') {
    return options.republicIds.indexOf(party.id) !== -1;
  }
  if (options.filterMode === 'hist' && options.region === 'esp') {
    return options.historicalIds.indexOf(party.id) !== -1;
  }
  return true;
}
