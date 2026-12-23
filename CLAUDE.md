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

## Projekt-Seiten (alle Projekte gleich aufgebaut)
Oben `ProjectHeader` (Art + Titel, Rare-Humans-Stil), dann alle Medien (Videos/Fotos), ganz unten
`ProjectDetailsBox` (Project Details). Beides in `components/ProjectDetail.tsx`.

## Weitere Anpassungen (13.12.)
- Filmprojekt-Box mobil: Watch-Buttons 12 px Schrift, Text füllt Breite, min. 64 px hoch; Read More 2x.
- Filmprojekt-Box Desktop: Box-Ränder links/rechts = Abstand Poster unten (POSTER_EDGE_GAP), Poster fix.
- Film-Detailseite: Trailer mit Liquid-Glass-Label „Trailer“ (Html5VideoPlayer `label`); mobil Reihenfolge
  Titel/Rolle → Beschreibung → Watch Full Movie → Trailer, Poster 73,6vw; Desktop Poster scale 1.95.
- Info: Portrait 1,3x (Desktop). Mobil: Abstände Q&A/Portrait/Skills/Based in Munich/Still here halbiert.
- Filmprojekt-Box mobil: Read More als 3. Button rechts neben dem Poster (Füllung #2a2a2a), kein Leerraum unter dem Poster.
- Watch-Trailer-Button (beide Versionen) spielt das R2-Video (trailerVideoUrl), nicht mehr YouTube.
- Film-Detailseite mobil: Abstände Full Movie→Trailer→Poster→Behind the Scenes je 24 px, Poster 66,24vw.
- Rare Humans Desktop: Video-Assets-Button größer, zentriert über dem mittleren Bild unter dem Titel.

## Stand 13.12. abends
- Mobil: Filmprojekt-Box Poster 172,8 px (46,08vw), Buttons 18 px Schrift; Watch Trailer oben bündig, Read More unten
  bündig mit dem Poster, Full Movie mittig. Portrait 1,2x. Back-Button 24 px.
- Mobil: Projekt-Videos randlos (w-screen), Reel-Projekte (Keshia/Willst du das, Korbinianswallfahrt): Mini-Katalog
  mit 3 Standbildern, Reel 2 vorausgewählt, nur ausgewähltes Reel groß.
- Desktop: Filmprojekt-Box als Ganzes 0,85x (DESKTOP_BOX_SCALE).
- Desktop: Projektvideos (Querformat) fast randlos, mittig, Breite = min(Bildschirm − 48 px, so dass Titel + Video
  auf den ersten Bildschirm passen) – `useDesktopVideoWidth` in ProjectDetail.tsx; Header kompakter (md:pt-8, md:mb-4).

- Desktop-Reels: großes Reel 0,9x (lg 40,5 % / md 45 %), Container mit fester Höhe (aspect) -> beim Wechsel springt nichts.
- Mobil Projektseiten: Back 16 px unter der Navigation, 16 px bis zur Art-Zeile; Titel→Video→Project Details je 20 px;
  Project-Details-Box kompakter; Reels 90vw (nicht randlos).

- Desktop: Querformat-Videos zusätzlich 0,95x (DESKTOP_VIDEO_SCALE); großes Reel 1,1x (lg 44,55 % / md 49,5 %).
- Mobil: Projektseiten füllen genau den Platz zwischen Navigation und Footer (kein Leer-Scrollen). Projekte mit nur
  einem Querformat-Video: Video exakt vertikal mittig (Kopf- und Details-Bereich flex 1 1 0px).
- Mobil: Back-Button 36 px mit 8 px Polster oben/unten.
- Mobil Filmprojekt-Box: Buttons scale 0.8 (Trailer Anker oben, Full Movie Mitte, Read More unten).

## Sprache EN / DE
- `utils/i18n.tsx`: LanguageProvider, `useLang()` (t, localizeProject, localizeRecent), Schalter in der Navbar.
- Übersetzt: Projekt-Art + Beschreibungen, Film-Beschreibung/Rolle/BTS-Texte, „Project Details“, und nur diese Buttons:
  Back→Zurück, Watch Full Movie→Ganzer Film, Watch Trailer→Trailer.
- Bewusst NICHT übersetzt: Hero (filmmaker/creative director, based in munich), Info-Texte (based in munich,
  available worldwide, still here? let's create art), Q&A (vorerst EN), sonstige Buttons, Rubriken (selected work, info).
- Neue Projekte: deutsche Texte in PROJECT_DE (nach Projekt-ID) ergänzen.

## Hero-Devices mobil
- Mobil eigene Dateien: devicesmobile.png (Rahmen) + devicesmobilescreen_12fps.webp (Bildschirme, 1280×720, 12 fps),
  beide 16:9 – gleiche Position/Skalierung wie Desktop-Devices. Desktop unverändert (devicestransparent.png + devicesscreen_12fps.webp).
- Showreel-Vollbild Desktop: so groß wie Projektvideos (utils/videoSize.ts), mindestens 1280 px bzw. Bildschirm − 96 px.
- Film-Detailseite mobil: Back 16 px unter der Navigation.

## Auf den letzten Blick – Behind the Scenes
- RECENT_PROJECT.btsPhotos (animiertes WebP, 7 BTS-Fotos hochkant, 3:4, 1,2 s/Bild), btsVideo (B-Roll MP4, 3:4),
  movieStills (animiertes WebP, 47 Stills, 16:9, 1920×1080, Qualität 86, 1,2 s/Bild; Klick = vergrößerte Ansicht). Quelldateien: ~/Documents/website/videos/BTS_Website/aufdenletztenblick.
- Detailseite: Abschnitte „Behind the Scenes“ (Fotos + B-Roll nebeneinander) und „Movie Stills“; kein „coming soon“-Text mehr.
- Startseiten-Box (Desktop): BTS-Karte zeigt nur die BTS-Fotos; Zeile lg:min-h-[238px] hält die Boxhöhe.

## Navigation
- Rechts neben dem Namen: „contact“ (mailto:info@davidreumann.com) – Desktop als Text, mobil als Mail-Symbol.

## Offen / nächste Schritte (Stand 14.12.)
- Ladezeit erledigt: devicesscreen_12fps.webp (animiertes WebP, 1920×1006 wie devicestransparent.png), cutouttv.webp (63 KB).
- Kontakt an weiteren Stellen (z. B. unter Project Details).
- Erledigt: Cloudflare Web Analytics (index.html, vor </body>) + Abschnitt in Datenschutzerklärung (Punkt 4).

## SEO
- index.html: Title, Meta-Description, Canonical, Open Graph, JSON-LD (Person), Favicon (fotos…/ASSETS/favicon.png).
- Hero: unsichtbare H1 (sr-only) mit Videograf/Fotograf/Filmmaker/Creative Director aus München.

## Medien
- Fotos/Grafiken: https://fotos.davidreumann.com/…  (Cloudflare R2)
- Videos: https://videos.davidreumann.com/…  (Cloudflare R2)
- Dateinamen kleingeschrieben, ohne Leerzeichen.

## Vorschau
`npm run dev` → http://localhost:3000 (am Handy: Network-Adresse aus dem Terminal)

- Premiere-Fotos: RECENT_PROJECT.premierePhotos (animiertes WebP, 12 Querformat-Fotos 3:2, 1200x800, 1,2 s/Bild). Desktop: linke Spalte Behind the Scenes (Fotos neben Movie Stills, B-Roll neben Premiere), Trennlinie, rechts Movie Stills + Premiere. Mobile: Movie Stills → Premiere → Behind the Scenes. Movie Stills + Premiere per Klick vergroessert (zoomSrc).

- Standardsprache ist Deutsch (readStoredLang-Fallback 'de', html lang="de"); EN per Schalter.

- Info-Page BTS-Loop: infopagebtsdavid.mp4 (4:5, 3deg gedreht). Desktop: Position per JS (Info.tsx place()): horizontal mittig zwischen Location-Text und rechter Bildschirmkante, vertikal 24px unter der Q&A-Box bei der laengsten Antwort (unsichtbare Messkopie), Breite 289px (lg)/204px, verkleinert bis min 150px wenn die Section sonst >120px laenger wuerde; Section bekommt bei Bedarf paddingBottom, Mobile rechts neben Software Skills (30vw, max 140px). Nur ein video-Element je nach isMobile.

- Projekte mit portrait: true (z. B. Dotan, id 8) zeigen ein einzelnes Hochformat-Video in Reel-Groesse wie Keshia (Mobile 90vw, Desktop 51.98%/46.78%).

- YouTube-Projekte (youtubeId, poserboi: intoxicated, blaue stunde v11) laufen als youtube-nocookie-iframe in derselben Groesse wie die Querformat-Videos.

- Info-Portrait besteht aus zwei Dateien: portraitPaper (Papierrahmen, hinten) + portraitPhoto (Foto, davor; left 2.85%, top 1.64%, w 93.96%, h 92.34%). og:image und Google-Vorschau nutzen portraitnew.jpg; portrait-web.jpg wird nicht mehr verwendet.
- Projekt-Thumbnails auf der Startseite: 5:4 (vorher 4:3). "See all"-Seite weiterhin 16:9.
