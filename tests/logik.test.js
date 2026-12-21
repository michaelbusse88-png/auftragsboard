import test from 'node:test';
import assert from 'node:assert/strict';
import { alsDatum, alsEuro, istUeberfaellig, neuerAuftrag } from '../logik.js';

test('Beträge erscheinen in Euro', () => {
  assert.equal(alsEuro(1450).replace(/\s/g, ' '), '1.450,00 €');
});

test('Datum erscheint deutsch', () => {
  assert.equal(alsDatum('2027-03-05'), '05.03.2027');
});

test('Eine Frist von gestern ist überfällig, eine von morgen nicht', () => {
  assert.equal(istUeberfaellig({ status: 'offen', frist: '2027-03-04' }, '2027-03-05'), true);
  assert.equal(istUeberfaellig({ status: 'offen', frist: '2027-03-06' }, '2027-03-05'), false);
});

test('Erledigte Aufträge sind nie überfällig', () => {
  assert.equal(istUeberfaellig({ status: 'erledigt', frist: '2027-03-01' }, '2027-03-05'), false);
});

const eingabe = { kunde: 'Bäckerei Beispiel', titel: 'Preisschilder drucken', frist: '2027-03-05', betrag: '120.50' };

test('Vier ausgefüllte Felder ergeben einen offenen Auftrag', () => {
  assert.deepEqual(neuerAuftrag(eingabe), { kunde: 'Bäckerei Beispiel', titel: 'Preisschilder drucken', frist: '2027-03-05', status: 'offen', betrag: 120.5 });
});

test('Fehlt ein Feld, entsteht kein Auftrag', () => {
  for (const feld of ['kunde', 'titel', 'frist', 'betrag']) {
    assert.equal(neuerAuftrag({ ...eingabe, [feld]: '' }), null, feld);
    assert.equal(neuerAuftrag({ ...eingabe, [feld]: '   ' }), null, feld);
  }
});

test('Ohne Auftragstext wird die Eingabe abgelehnt', () => {
  assert.equal(neuerAuftrag({ ...eingabe, titel: '' }), null);
});
