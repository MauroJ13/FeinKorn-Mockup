# Feinkorn – Gastronomie-Mockup

Demo einer modernen Gastronomie-Webseite für den fiktiven Betrieb «Feinkorn» (Backstube, Kaffeebar, Mittagstisch).
Umgesetzt mit Vite, React und TypeScript. Alle Texte, Preise und Adressen sind erfunden; die Fotos stammen von Unsplash.

## Lokal starten

Voraussetzung: Node.js 20.19 oder neuer.

```bash
npm install
npm run dev       # Entwicklungsserver auf http://localhost:5173
npm run build     # Typecheck + Produktions-Build nach dist/
npm run preview   # Build lokal ansehen
```

**Hinweis zu VS Code «Live Server»:** Live Server kann TypeScript/JSX nicht ausführen – direkt auf `index.html`
angewendet bleibt die Seite weiss. Für die Entwicklung `npm run dev` verwenden. Wer trotzdem Live Server nutzen will:
zuerst `npm run build` ausführen; `.vscode/settings.json` stellt Live Server so ein, dass er den Ordner `dist/` ausliefert.

## Projektstruktur

```
.github/workflows/deploy.yml   GitHub-Pages-Deployment
public/                        Statische Dateien (Favicon)
src/
  components/                  Abschnitte der Seite (Header, Hero, Mittagstisch, Karte …)
  data/content.ts              Alle Inhalte an einem Ort
  hooks/                       Öffnungsstatus (live) und Scroll-Animationen
  styles/global.css            Design-System, Layout, Responsive, Animationen
index.html
vite.config.ts
```

## Deployment auf GitHub Pages

1. Repository auf GitHub erstellen und das Projekt auf den Branch `main` pushen.
2. Auf GitHub unter **Settings → Pages → Build and deployment → Source** «GitHub Actions» wählen.
3. Jeder Push auf `main` baut und veröffentlicht die Seite automatisch unter
   `https://<benutzername>.github.io/<repository-name>/`.

Der Basispfad wird im Workflow automatisch von GitHub Pages übernommen (`/<repository-name>/` für Projektseiten,
`/` für ein Repository `<benutzername>.github.io` oder eine eigene Domain) – hier muss nichts angepasst werden.

Die `package-lock.json` mit committen – der Workflow nutzt dann `npm ci` für reproduzierbare Builds.
