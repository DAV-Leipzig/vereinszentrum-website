# Vereinszentrum Leipzig – Projektseite

Öffentliche Infoseite der DAV Sektion Leipzig zum Vereinszentrum „Kletterkraftwerk Leipzig“ am Gleisdreieck.

- Führende Domain: **vereinszentrum-leipzig.de**
- Weiterleitung (301): **kletterkraftwerk-leipzig.de** → vereinszentrum-leipzig.de
- Technik: statische Seite (Astro), Redaktion über Pages CMS, Hosting auf deutschem Webspace

## Inhalte pflegen (Redaktion)

1. Auf https://app.pagescms.org mit dem eigenen GitHub-Konto anmelden.
2. Repository `DAV-Leipzig/vereinszentrum-website` öffnen.
3. Neuigkeiten, Zeitplan, Unterlagen, FAQ, Kennzahlen oder Einstellungen bearbeiten und speichern.
4. Nach etwa 1–2 Minuten ist die Änderung online.

Regeln:
- Zahlen nur aus „Arbeitsstand_Kennzahlen_Vereinszentrum“ übernehmen.
- Jede Planabbildung mit „Libero Architekten · Planungsstand, Änderungen vorbehalten“ beschriften.
- Bildnachweis: Pläne und Visualisierungen „Libero Architekten“, Fotos vom Boden „Foto: Jens Stöbe“, Drohnenaufnahmen „Foto: DAV Leipzig“. Wird über das Feld „Art“ in `src/data/bilder.yml` automatisch gesetzt.
- Bilder vor dem Hochladen auf max. 2000 px Breite verkleinern (JPG/WebP).
- Das Repository ist öffentlich: Entwürfe sind im Code einsehbar. Nichts Vertrauliches eintragen.

## Technik

```bash
npm install
npm run dev     # lokale Vorschau auf http://localhost:4321
npm run build   # fertige Seite in dist/
```

Struktur:
- `src/data/*.yml` – Zeitplan, Unterlagen, FAQ, Kennzahlen, Einstellungen
- `src/content/news/*.md` – Neuigkeiten
- `public/images`, `public/unterlagen` – Bilder und PDFs
- `public/.htaccess` – HTTPS, Domain-Weiterleitung, Sicherheits-Header
- `.pages.yml` – Felder der Redaktionsoberfläche
- `src/styles/kletterkraftwerk.css` – Design-Tokens (Farben P1–P10/K1/K2, Montserrat, Grundform-Lagen 0–15)
- `src/styles/global.css` – seitenweites Layout auf Basis der Tokens
- `src/fonts` – Montserrat, selbst gehostet (OFL), keine Google-Fonts-Einbindung
- `public/logo` – Wortmarke (Übergangs-Nachbau) und Sektionslogo

## Gestaltung

Corporate Design der DAV Kletter-/Boulderzentren (Style Guide 08/2024), Bezeichnung „DAV kletter vereins zentrum LEIPZIG“, Farbgruppe P2 Orange · P1 Gelb · P5 Blau mit K1/K2.

- Nur Palettenfarben aus `kletterkraftwerk.css`, keine Verläufe, Schatten oder runden Ecken.
- Headlines in Versalien im 10°-Rahmen (`kk-schraeg`), Grundformen nur über `kk-form kk-lage-0` … `kk-lage-15`.
- Kein weißer Text auf Gelb oder Orange; Fließtext K2 auf Weiß.
- `public/logo/wortmarke-INTERIM-P2.svg` ist ein Übergangs-Nachbau. Sobald das offizielle Logo-Paket des Bundesverbands vorliegt, ersetzen (internes Material nur mit Zustimmung ins öffentliche Repo).
- `.github/workflows/deploy.yml` – automatischer Upload per FTPS

## Einrichtung (einmalig)

1. **Hosting** buchen (Empfehlung: Hetzner Webhosting S) und Auftragsverarbeitungsvertrag abschließen.
2. Beide Domains im Hosting als externe Domains anlegen, beide auf dasselbe Verzeichnis zeigen lassen, SSL (Let's Encrypt) aktivieren.
3. **DNS bei Wix** (Sektionsaccount → Domains → DNS-Einträge verwalten), für beide Domains:
   - A-Eintrag `@` → IP-Adresse des Webspace
   - CNAME `www` → Domain bzw. Hostname laut Hoster
   - alte Wix-A-Einträge löschen
4. **GitHub-Secrets** im Repository anlegen (Settings → Secrets and variables → Actions):
   `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`; optional Variable `FTP_SERVER_DIR`.
5. **Pages CMS**: Redakteure als Mitglieder mit Schreibrecht ins Repository einladen.
6. Vor dem Livegang: Platzhalter in `[eckigen Klammern]` in Impressum, Datenschutz und Einstellungen füllen; Datenschutzerklärung prüfen lassen.
