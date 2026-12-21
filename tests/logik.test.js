import test from 'node:test';
import assert from 'node:assert/strict';
import { alsDatum, alsEuro, istUeberfaellig } from '../logik.js';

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
