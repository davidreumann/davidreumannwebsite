# Projekt-Notizen: davidreumann.com (Website v2)

## Gekoppelte Gruppen – immer gemeinsam behandeln
Wenn eine dieser Gruppen verschoben oder skaliert wird, passiert das für alle Elemente der Gruppe
gleichmäßig und mit demselben Ankerpunkt.

- **TV Container** = Showreel-Video (Vorschau), Showreel-Icon, TV-Cutout (cutouttv.png), DVD-Icon
- **Devices** = Devices-PNG + Devices-Screen (liegen exakt aufeinander)

Umsetzung: `components/Hero.tsx`, Konstanten `TV_CONTAINER_SHIFT`, `DEVICES_SHIFT`,
`HERO_SECTION_MOBILE_HEIGHT` ganz oben in der Datei.

## Bisherige Anpassungen
- Mobil (Hochformat): TV Container 15 % der Bildschirmhöhe nach oben, Devices 3 % nach oben,
  Ende der Start-Sektion wandert um denselben Betrag wie der TV Container mit. Devices und
  TV Container dürfen nah beieinander sein, aber nicht überlappen.
- Danach: TV Container mobil 30 px wieder runter (netto 15 % − 30 px), Sektionsende 35 px runter.
- Read More (Film „Auf den letzten Blick“), mobil: Poster 92 % der Bildschirmbreite, unter dem Trailer.
- Filmprojekt-Box mobil: Überschrift (Filmprojekt + Titel 34 px) mittig oben, darunter Poster
  216 px breit links + zweizeilige Buttons rechts; Box-Höhe automatisch, ~8 px bis zur Linie über Read More.
- Filmprojekt-Box Desktop: 3 Spalten 244px | flexibel | 244px, Poster scale 1.62 (fast Boxhöhe),
  CONTENT_SHIFT 32 (Poster/Text nach rechts, Behind the Scenes nach links, Box schmaler), Titel 44 px.
- Galerien Pepe Culture Club (9) & Gasthof Sonnenheim (11): fast randlos (6 px mobil / 12 px Desktop),
  vertikaler Abstand 16 / 43 px; alle Galeriebilder im echten Seitenverhältnis (keine Balken).
- Rare Humans (14) mobil: Titel und Video-Assets-Button nebeneinander.
- Filmprojekt-Box Desktop (ab 1024 px): ganze Box per zoom proportional skaliert, 24 px Abstand
  zum Bildschirmrand, Layout auf 1152 px Basisbreite (`components/RecentWork.tsx`).

## Medien
- Fotos/Grafiken: https://fotos.davidreumann.com/…  (Cloudflare R2)
- Videos: https://videos.davidreumann.com/…  (Cloudflare R2)
- Dateinamen kleingeschrieben, ohne Leerzeichen.

## Vorschau
`npm run dev` → http://localhost:3000 (am Handy: Network-Adresse aus dem Terminal)
