import { alsDatum, alsEuro, heute, istUeberfaellig, neuerAuftrag } from './logik.js';

// Erfundene Beispieldaten. Die Fristen rechnen ab heute, damit das Beispiel immer aktuell aussieht.
const inTagen = anzahl => { const d = new Date(); d.setDate(d.getDate() + anzahl); return heute(d); };
const auftraege = [
  { kunde: 'Tischlerei Beispiel', titel: 'Webseite überarbeiten', frist: inTagen(12), status: 'offen', betrag: 1450 },
  { kunde: 'Praxis Muster', titel: 'Drucker einrichten', frist: inTagen(0), status: 'in Arbeit', betrag: 180 },
  { kunde: 'Café Vorlage', titel: 'Speisekarte als PDF', frist: inTagen(-3), status: 'offen', betrag: 240 },
  { kunde: 'Studio Probe', titel: 'Datensicherung prüfen', frist: inTagen(-8), status: 'erledigt', betrag: 320 },
  { kunde: 'Verein Testfall', titel: 'Mitgliederliste ordnen', frist: inTagen(25), status: 'offen', betrag: 95.5 },
];

function zelle(text, klasse) {
  const td = document.createElement('td');
  td.textContent = text;
  if (klasse) td.className = klasse;
  return td;
}

function zeigen() {
  document.querySelector('#liste').replaceChildren(...auftraege.map(a => {
    const zeile = document.createElement('tr');
    const spaet = istUeberfaellig(a);
    const status = zelle('');
    const marke = document.createElement('span');
    marke.className = 'status';
    marke.textContent = a.status;
    status.append(marke);
    zeile.append(zelle(a.kunde), zelle(a.titel), zelle(alsDatum(a.frist) + (spaet ? ' (überfällig)' : ''), spaet ? 'frist-vorbei' : ''), status, zelle(alsEuro(a.betrag), 'zahl'));
    return zeile;
  }));
}

zeigen();

document.querySelector('#formular').addEventListener('submit', ereignis => {
  ereignis.preventDefault();
  const formular = ereignis.currentTarget;
  const auftrag = neuerAuftrag(Object.fromEntries(new FormData(formular)));
  document.querySelector('#hinweis').textContent = auftrag ? '' : 'Bitte alle vier Felder ausfüllen.';
  if (!auftrag) return;
  auftraege.push(auftrag);
  zeigen();
  formular.reset();
});
