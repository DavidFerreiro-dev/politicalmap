export function updateSidebarLeft(region, filterMode, hasSeats) {
  const spanishOnly = region === 'esp';
  const spanishOrGalicia = spanishOnly || region === 'gal';
  const visibility = {
    btnAll: spanishOrGalicia,
    btnSeats: spanishOrGalicia,
    btnEstatales: spanishOnly,
    btnActuales: spanishOnly,
    btnHist: spanishOnly,
    btnRep2: spanishOnly,
    btnChart: spanishOnly || region === 'usa',
    btnParliament: spanishOnly && hasSeats
  };

  Object.keys(visibility).forEach(function(id) {
    const button = document.getElementById(id);
    if (button) button.style.display = visibility[id] ? 'flex' : 'none';
  });

  ['btnAll', 'btnSeats', 'btnEstatales', 'btnActuales', 'btnHist', 'btnRep2'].forEach(function(id) {
    const button = document.getElementById(id);
    if (button) button.classList.remove('active');
  });
  const activeButton = document.getElementById({
    all: 'btnAll',
    seats: 'btnSeats',
    estatales: 'btnEstatales',
    actuales: 'btnActuales',
    hist: 'btnHist',
    rep2: 'btnRep2'
  }[filterMode]);
  if (activeButton) activeButton.classList.add('active');

  const parliamentButton = document.getElementById('btnParliament');
  if (parliamentButton) {
    parliamentButton.textContent = '🏛️ HEMICICLO ACTUAL';
    parliamentButton.title = 'Ver el Congreso actual';
  }
}
