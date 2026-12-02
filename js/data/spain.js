import { loadDatabase } from './source.js';

function isSpanishParty(party) {
  return Array.isArray(party.region)
    ? party.region.indexOf('esp') !== -1
    : party.region === 'esp';
}

export async function loadSpainData() {
  const database = await loadDatabase();
  return {
    PartidosFalsos: database.PartidosFalsos,
    meta: database.meta,
    parties: database.parties.filter(isSpanishParty)
  };
}
