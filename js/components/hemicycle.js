import { isInRegion, sumSeats } from '../utils/calculations.js';

export function getCurrentCongressParties(database, region, historicalIds) {
  if (!database || !database.parties) return [];
  return database.parties.filter(function(party) {
    return isInRegion(party, region) &&
      party.seats_congress > 0 &&
      historicalIds.indexOf(party.id) === -1;
  });
}

export function getCurrentCongressTotal(parties) {
  return sumSeats(parties);
}
