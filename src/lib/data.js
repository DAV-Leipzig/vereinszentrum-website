// Liest die redaktionellen YAML-Dateien aus src/data (gepflegt über Pages CMS).
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const dataDir = path.resolve('src/data');

export function loadData(name) {
  const file = path.join(dataDir, `${name}.yml`);
  return YAML.parse(fs.readFileSync(file, 'utf8')) ?? {};
}

export function formatDate(value, opts = { day: '2-digit', month: '2-digit', year: 'numeric' }) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString('de-DE', opts);
}

// News (Markdown-Dateien in src/content/news), neueste zuerst, Entwürfe ausgeblendet
export function getNews() {
  const modules = import.meta.glob('../content/news/*.md', { eager: true });
  return Object.entries(modules)
    .map(([file, mod]) => ({
      slug: file.split('/').pop().replace(/\.md$/, ''),
      ...mod.frontmatter,
      Content: mod.Content,
    }))
    .filter((n) => !n.entwurf)
    .sort((a, b) => new Date(b.datum) - new Date(a.datum));
}

// ---------- Bilder ----------
const publicDir = path.resolve('public');

const standardNachweis = {
  visualisierung: 'Libero Architekten · Planungsstand, Änderungen vorbehalten',
  plan: 'Libero Architekten · Planungsstand, Änderungen vorbehalten',
  foto: 'Foto: Jens Stöbe',
  drohne: 'Foto: DAV Leipzig',
};

// Bildnachweis unter einem Bild: eigener Text oder Standard nach „art“
export function nachweis(b = {}) {
  if (b.nachweis != null && b.nachweis !== '') return b.nachweis;
  return standardNachweis[b.art] ?? '';
}

// Kleine Fassung (…-800.webp), falls vorhanden; sonst das Bild selbst
export function kleineFassung(src = '') {
  const klein = src.replace(/\.(\w+)$/, '-800.$1');
  return klein !== src && fs.existsSync(path.join(publicDir, klein)) ? klein : src;
}

// srcset aus kleiner und großer Fassung (nur wenn beide existieren)
export function srcset(src = '') {
  const klein = kleineFassung(src);
  return klein === src ? undefined : `${klein} 800w, ${src} 1800w`;
}

// Breite und Höhe eines Bildes aus public/ (für width/height-Attribute)
const masseCache = new Map();
export async function masse(src = '') {
  if (!src) return undefined;
  if (!masseCache.has(src)) {
    const datei = path.join(publicDir, src);
    if (!fs.existsSync(datei)) return undefined;
    const { default: sharp } = await import('sharp');
    const { width, height } = await sharp(datei).metadata();
    masseCache.set(src, { width, height });
  }
  return masseCache.get(src);
}

// ---------- Mehrzeilige Texte aus dem CMS ----------
// Macht aus einem einfachen Textfeld gegliedertes HTML:
//   Leerzeile                     → neuer Absatz
//   kurze Zeile mit ? oder : am Ende, direkt gefolgt von Text → Zwischenüberschrift
//   Zeilen mit „- “ am Anfang     → Aufzählung
//   **so**                        → fett
// Enthält das Feld schon HTML (z. B. aus einem Rich-Text-Feld), bleibt es unverändert.
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export function textAlsHtml(text = '') {
  const t = String(text ?? '').trim();
  if (!t) return '';
  if (/^<[a-z][\s\S]*>$/i.test(t)) return t;
  return t
    .split(/\n\s*\n/)
    .map((block) => {
      const zeilen = block.split('\n').map((z) => z.trim()).filter(Boolean);
      let html = '';
      if (zeilen.length > 1 && zeilen[0].length <= 120 && /[?:]$/.test(zeilen[0])) {
        html += `<h3>${inline(zeilen.shift())}</h3>`;
      }
      if (zeilen.length && zeilen.every((z) => /^[-–•]\s+/.test(z))) {
        return html + `<ul>${zeilen.map((z) => `<li>${inline(z.replace(/^[-–•]\s+/, ''))}</li>`).join('')}</ul>`;
      }
      return html + (zeilen.length ? `<p>${zeilen.map(inline).join('<br />')}</p>` : '');
    })
    .join('');
}
