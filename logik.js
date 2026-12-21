// Rechnen und Prüfen, ohne Anzeige. Die Tests in tests/ benutzen diese Datei.

export function alsEuro(betrag) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(betrag);
}

export function alsDatum(datum) {
  const [jahr, monat, tag] = datum.split('-');
  return `${tag}.${monat}.${jahr}`;
}

// Datum als Text im Format JJJJ-MM-TT, damit sich zwei Tage direkt vergleichen lassen
export function heute(jetzt = new Date()) {
  const zwei = zahl => String(zahl).padStart(2, '0');
  return `${jetzt.getFullYear()}-${zwei(jetzt.getMonth() + 1)}-${zwei(jetzt.getDate())}`;
}

export function istUeberfaellig(auftrag, tag = heute()) {
  return auftrag.status !== 'erledigt' && auftrag.frist <= tag;
}

// Ergibt einen offenen Auftrag oder null, wenn ein Feld fehlt
export function neuerAuftrag(eingabe) {
  const [kunde, titel, frist, betrag] = ['kunde', 'titel', 'frist', 'betrag'].map(feld => (eingabe[feld] ?? '').trim());
  if (!kunde || !titel || !frist || !betrag) return null;
  return { kunde, titel, frist, status: 'offen', betrag: Number(betrag) };
}
