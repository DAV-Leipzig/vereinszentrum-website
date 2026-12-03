// Übernimmt Bilder aus dem Broschüren-Ordner (Libero Architekten) nach public/images
// und erzeugt je Bild eine große (für die Detailansicht) und eine kleine Fassung (für Vorschauen).
//
// Aufruf:  node scripts/bilder-importieren.mjs "<Pfad zum Ordner Broschüre>"
//
// Ergebnis: public/images/<gruppe>/<name>.webp  und  public/images/<gruppe>/<name>-800.webp
// Die Komponente <Bild> nutzt die -800-Fassung automatisch, wenn sie existiert.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const quelle = process.argv[2];
if (!quelle || !fs.existsSync(quelle)) {
  console.error('Bitte den Pfad zum Ordner „Broschüre“ angeben.');
  process.exit(1);
}

const gruppen = [
  { von: 'Bilder/Fotos', nach: 'fotos', gross: 1800, qualitaet: 78 },
  { von: 'Bilder/Visualisierungen', nach: 'visualisierungen', gross: 2000, qualitaet: 82 },
  { von: 'Plaene_Bilder', nach: 'plaene', gross: 2400, qualitaet: 82 },
];

const name = (datei) => path.basename(datei).replace(/\.\w+$/, '').toLowerCase();

for (const g of gruppen) {
  const ein = path.join(quelle, g.von);
  const aus = path.resolve('public/images', g.nach);
  fs.mkdirSync(aus, { recursive: true });
  for (const datei of fs.readdirSync(ein).filter((d) => /\.(jpe?g|webp|png)$/i.test(d)).sort()) {
    const src = path.join(ein, datei);
    const n = name(datei);
    await sharp(src).rotate().resize({ width: g.gross, height: g.gross, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: g.qualitaet }).toFile(path.join(aus, `${n}.webp`));
    await sharp(src).rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 74 }).toFile(path.join(aus, `${n}-800.webp`));
    console.log(`${g.nach}/${n}`);
  }
}
