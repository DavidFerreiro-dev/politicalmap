import { loadDatabase } from './source.js';

function isSpanishParty(party) {
  return Array.isArray(party.region)
    ? party.region.indexOf('esp') !== -1
    : party.region === 'esp';
}

export async function loadRegionParties() {
  const database = await loadDatabase();
  return database.parties.filter(function(party) {
    return !isSpanishParty(party);
  });
}
