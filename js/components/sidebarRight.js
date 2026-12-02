import { createElement, clearElement } from '../utils/dom.js';
import { getMajority, isInRegion, sumSeats } from '../utils/calculations.js';

export function renderRegionalNotice(container) {
  const notice = createElement('div', 'region-data-notice');
  notice.setAttribute('role', 'status');
  notice.textContent = 'Aviso: los datos de los demás países y regiones no se actualizan con regularidad.';
  container.appendChild(notice);
}

export function renderSpainSummary(container, parties, setLogoImage) {
  const seatsParties = parties.filter(function(party) {
    return isInRegion(party, 'esp') && party.seats_congress > 0;
  }).sort(function(a, b) {
    return b.seats_congress - a.seats_congress;
  });
  const totalSeats = sumSeats(seatsParties);
  const majority = getMajority(totalSeats);
  const pp = seatsParties.find(function(party) { return party.id === 'pp'; });
  const card = createElement('section', 'panel-congress-summary');
  card.setAttribute('aria-label', 'Congreso actual de España');

  if (pp) {
    const leaderCard = createElement('div', 'panel-leader-card');
    const portrait = createElement('img', 'panel-leader-portrait');
    portrait.alt = pp.leader || 'Alberto Núñez Feijóo';
    portrait.loading = 'lazy';
    if (pp.leader_img) setLogoImage(portrait, pp.leader_img, function() {
      portrait.hidden = true;
    });

    const logo = createElement('img', 'panel-leader-logo');
    logo.alt = 'Logo del Partido Popular';
    logo.loading = 'lazy';
    if (pp.logo_url) setLogoImage(logo, pp.logo_url, function() {
      logo.hidden = true;
    });

    const person = createElement('div', 'panel-leader-info');
    person.appendChild(createElement('span', 'panel-leader-kicker', 'FUERZA CON MÁS ESCAÑOS'));
    person.appendChild(createElement('strong', 'panel-leader-name', pp.leader || 'Alberto Núñez Feijóo'));
    person.appendChild(createElement('span', 'panel-leader-party', 'Partido Popular · ' + pp.seats_congress + ' escaños'));
    leaderCard.appendChild(portrait);
    leaderCard.appendChild(person);
    leaderCard.appendChild(logo);
    card.appendChild(leaderCard);
  }

  const title = createElement('div', 'panel-congress-header');
  title.appendChild(createElement('span', 'panel-congress-title', 'CONGRESO ACTUAL'));
  title.appendChild(createElement('span', 'panel-congress-total', totalSeats + ' escaños'));
  card.appendChild(title);
  card.appendChild(createElement('div', 'panel-congress-sub', 'Mayoría absoluta: ' + majority + ' · Congreso de los Diputados'));

  const leading = seatsParties.slice(0, 3);
  const leadingSeats = sumSeats(leading);
  const bar = createElement('div', 'panel-congress-bar');
  leading.forEach(function(party) {
    const slice = createElement('div', 'panel-congress-slice');
    slice.style.width = (party.seats_congress / totalSeats * 100) + '%';
    slice.style.background = party.color;
    slice.title = party.acronym + ': ' + party.seats_congress + ' escaños';
    bar.appendChild(slice);
  });
  const rest = createElement('div', 'panel-congress-slice');
  rest.style.width = (totalSeats ? (totalSeats - leadingSeats) / totalSeats * 100 : 0) + '%';
  rest.style.background = '#607D8B';
  rest.title = 'Resto: ' + (totalSeats - leadingSeats) + ' escaños';
  bar.appendChild(rest);
  card.appendChild(bar);

  const legend = createElement('div', 'panel-congress-legend');
  leading.forEach(function(party) {
    const item = createElement('div', 'panel-congress-legend-item');
    const dot = createElement('span', 'panel-congress-dot');
    dot.style.background = party.color;
    item.appendChild(dot);
    item.appendChild(createElement('span', '', party.acronym + ': ' + party.seats_congress));
    legend.appendChild(item);
  });
  const restItem = createElement('div', 'panel-congress-legend-item');
  const restDot = createElement('span', 'panel-congress-dot');
  restDot.style.background = '#607D8B';
  restItem.appendChild(restDot);
  restItem.appendChild(createElement('span', '', 'Resto: ' + (totalSeats - leadingSeats)));
  legend.appendChild(restItem);
  card.appendChild(legend);

  clearElement(container);
  container.appendChild(card);
}
