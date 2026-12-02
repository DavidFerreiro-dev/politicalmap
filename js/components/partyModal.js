import { createElement, clearElement } from '../utils/dom.js';

export function renderPartyCongressCard(container, party, onOpenHemicycle) {
  clearElement(container);
  if (!party) {
    container.style.display = 'none';
    return;
  }
  const card = createElement('div', 'party-congress-card');
  card.appendChild(createElement('div', 'party-congress-card-title', 'CONGRESO ACTUAL'));
  card.appendChild(createElement('div', 'party-congress-card-seats', party.seats_congress + ' escaños'));
  card.appendChild(createElement('div', 'party-congress-card-desc', 'Cámara de 350 escaños · Mayoría absoluta: 176'));
  const button = createElement('button', 'party-congress-card-button', '🏛️ Ver hemiciclo actual');
  button.type = 'button';
  button.addEventListener('click', onOpenHemicycle);
  card.appendChild(button);
  container.appendChild(card);
  container.style.display = 'block';
}
