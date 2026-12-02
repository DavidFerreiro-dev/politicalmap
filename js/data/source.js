const databaseUrl = new URL('../../database.json', import.meta.url);
let databasePromise;

export function loadDatabase() {
  if (!databasePromise) {
    databasePromise = fetch(databaseUrl)
      .then(function(response) {
        if (!response.ok) {
          throw new Error('No se pudo cargar database.json: ' + response.status);
        }
        return response.json();
      })
      .catch(function(error) {
        databasePromise = null;
        throw error;
      });
  }
  return databasePromise;
}
