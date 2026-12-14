import React, { createContext, useContext, useEffect, useState } from 'react';

// ------------------------------------------------------------------
// Sprachumschaltung EN / DE
// Übersetzt werden nur Inhalte, bei denen es wichtig ist (Beschreibungen,
// Projektart, Rolle, Überschriften der Detailseiten) und genau diese Buttons:
// Back → Zurück, Watch Full Movie → Ganzer Film, Watch Trailer → Trailer.
// NICHT übersetzt: Startseiten-Hero, Info-Texte (based in munich …), Q&A (vorerst EN).
// ------------------------------------------------------------------

export type Lang = 'en' | 'de';

const STORAGE_KEY = 'dr-lang';

const UI = {
  back: { en: 'Back', de: 'Zurück' },
  watchFullMovie: { en: 'Watch Full Movie', de: 'Ganzer Film' },
  projectDetails: { en: 'Project Details', de: 'Projektdetails' },
  role: { en: 'Role: Director / Screenwriter / DOP / Editor', de: 'Rolle: Regie / Drehbuch / Kamera / Schnitt' },
  btsHeading: { en: 'Behind The Scenes & Materials', de: 'Behind the Scenes & Material' },
  btsStills: { en: 'Production Stills Coming Soon', de: 'Produktionsfotos folgen' },
  btsDiaries: { en: 'Set Diaries Coming Soon', de: 'Set-Tagebuch folgt' },
  btsNotes: { en: "Director's Notes Coming Soon", de: 'Notizen der Regie folgen' },
} as const;

export type UIKey = keyof typeof UI;

// Deutsche Projekttexte, nach Projekt-ID
const PROJECT_DE: Record<number, { subtitle?: string; description?: string }> = {
  14: { subtitle: 'Launch-Kampagne', description: 'Eine Launch-Kampagne mit Foto- und Videoarbeiten für die Modemarke „Rare Humans“, gedreht in Wien.' },
  12: { subtitle: 'Musikvideo', description: 'Ein Pop-Punk-Musikvideo, gedreht im Football-Stadion der Ducks in Salzburg.' },
  9: { subtitle: 'Event', description: 'Eventfotografie und Aftermovie im PepeCultureClub Salzburg.' },
  10: { subtitle: 'Promo-Reels', description: 'Social-Media-Promo-Reels für Keshias neuen Song „Willst du das?“' },
  15: { subtitle: 'Social-Media-Reels', description: 'Social-Media-Reels für die „Korbinianswallfahrt“, ein Event in Freising.' },
  2: { subtitle: 'Event', description: 'Ein Event von Doyobe.' },
  11: { subtitle: 'Highlight-Fotos & -Video', description: 'Fotos und Videos für das Gasthof Sonnenheim.' },
  7: { subtitle: 'Herovideo', description: '3D-Herovideo für NiceCheckIn, gemacht mit Blender und Unreal Engine.' },
  8: { subtitle: 'Reel-Aftermovie', description: 'Reel-Aftermovie für Dotan in der Elbphilharmonie.' },
  4: { subtitle: 'Musikvideo', description: 'Ein künstlerisches Musikvideo, dessen Kameraführung vom Dokumentarfilm inspiriert ist.' },
  3: { subtitle: 'Fotoshooting', description: 'Fotoshooting für das Musikstudio Melancholiewerke in München.' },
  1: { subtitle: 'Musikvideo', description: 'Ein fast schwarz-weißes Musikvideo, überwiegend mit Weitwinkelobjektiven gedreht – für einen kompromisslosen, rohen Look.' },
  5: { subtitle: 'Event', description: 'Ein tanzorientiertes Event von Doyobe in Kooperation mit dem Hans-Peter-Porsche Traumwerk.' },
};

const RECENT_DE = {
  description: 'Ein Herzensprojekt von mir, gedreht im Laufe des Jahres 2026 ohne Budget.\nWir wollten zeigen, dass Leidenschaft, Kreativität und Zeit alles sind, was man für einen unvergesslichen Film braucht.\nDer Film spielt bewusst mit Klischees und ist von den Highschool-Filmen der 2000er inspiriert.',
  behindTheScenesText: 'Behind-the-Scenes-Material und Fotos folgen bald …',
};

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: UIKey) => string;
  /** Projekt mit Texten in der aktuellen Sprache (Fallback: Englisch) */
  localizeProject: <T extends { id?: number; subtitle?: string; description?: string }>(p: T) => T;
  /** Aktuelles Filmprojekt (RECENT_PROJECT) in der aktuellen Sprache */
  localizeRecent: <T extends { description: string; behindTheScenesText: string }>(p: T) => T;
}

const LangContext = createContext<LangContextValue | null>(null);

const readStoredLang = (): Lang => {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v === 'en' || v === 'de') return v;
  } catch { /* Speicher nicht verfügbar */ }
  return 'de'; // Standard: Deutsch
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignorieren */ }
  }, [lang]);

  const value: LangContextValue = {
    lang,
    setLang: setLangState,
    t: (key) => UI[key][lang],
    localizeProject: (p) => {
      if (lang === 'en' || p.id === undefined || !PROJECT_DE[p.id]) return p;
      return { ...p, ...PROJECT_DE[p.id] };
    },
    localizeRecent: (p) => (lang === 'en' ? p : { ...p, ...RECENT_DE }),
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = (): LangContextValue => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
};

/** Schalter „EN | DE“ für die Navigationsleiste */
export const LanguageSwitch: React.FC = () => {
  const { lang, setLang } = useLang();
  const btn = (l: Lang) => (
    <button
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      className={`${lang === l ? 'text-white font-normal' : 'text-gray-500 hover:text-white'} transition-colors bg-transparent border-none cursor-pointer tracking-wide`}
    >
      {l}
    </button>
  );
  return (
    <div className="flex items-center gap-1 md:gap-1.5 border-l border-[#333333] pl-2.5 md:pl-5" aria-label="Sprache / Language">
      {btn('en')}
      <span className="text-gray-600">/</span>
      {btn('de')}
    </div>
  );
};
