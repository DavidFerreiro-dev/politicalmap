export const appState = {
  db: null,
  activePin: null,
  currentRegion: 'esp',
  filterMode: 'actuales',
  searchQuery: '',
  currentView: 'map'
};

export function updateAppState(values) {
  Object.assign(appState, values);
}
