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
