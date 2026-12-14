import { useEffect, useState } from 'react';

// Desktop (ab 768 px): Projektvideo fast randlos (24 px Rand), aber so begrenzt, dass Titel + Video
// zusammen auf den ersten Bildschirm passen. Liefert die Breite in px oder undefined (mobil).
const DESKTOP_VIDEO_SCALE = 0.95; // Feinjustierung der Desktop-Videogröße
const VIDEO_EDGE = 24;          // Rand links/rechts
const VIDEO_TOP_SPACE = 173;    // Platz über dem Video (Navigation + Back/Titel) + 16 px unten
export const useDesktopVideoWidth = () => {
  const calc = () => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return undefined;
    const cw = document.documentElement.clientWidth;
    return Math.round(DESKTOP_VIDEO_SCALE * Math.min(cw - 2 * VIDEO_EDGE, (window.innerHeight - VIDEO_TOP_SPACE) * 16 / 9));
  };
  const [w, setW] = useState<number | undefined>(calc);
  useEffect(() => {
    const update = () => setW(calc());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return w;
};

