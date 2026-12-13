import React, { useEffect, useState } from 'react';
import { RECENT_PROJECT as RECENT_RAW } from '../utils/constants';
import { useLang } from '../utils/i18n';

interface RecentWorkProps {
  onReadMore: () => void;
}

const RecentWork: React.FC<RecentWorkProps> = ({ onReadMore }) => {
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);
  const { lang, localizeRecent } = useLang();
  const RECENT_PROJECT = localizeRecent(RECENT_RAW);

  // Desktop (ab lg / 1024 px): Box wird als Ganzes proportional skaliert, sodass ihre
  // Seiten fast an den Bildschirmrand reichen. Layout ist auf BASE_WIDTH ausgelegt
  // und wird per CSS-zoom vergrößert/verkleinert – alle Elemente behalten ihre Verhältnisse.
  const BASE_WIDTH = 1152;   // Breite, für die das Box-Layout gestaltet ist
  const DESKTOP_BOX_SCALE = 0.85; // ganze Box als Einheit auf 85 % (um die Mitte)
  const EDGE_MARGIN = 24;    // Abstand der Box zum Bildschirmrand (pro Seite, in px)
  const POSTER_EDGE_GAP = 12.8; // Desktop: Abstand Poster-links zur Box = Poster-unten zur Box; gleicher Abstand rechts von Behind the Scenes
  const CONTENT_SHIFT = 32;  // Desktop: Poster/Text rücken um diesen Wert nach rechts, Behind the Scenes nach links, Box wird je Seite so viel schmaler (Basis-px)
  const [desktopZoom, setDesktopZoom] = useState<number | null>(null);
  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth; // ohne Scrollbalken
      setDesktopZoom(window.innerWidth >= 1024 ? DESKTOP_BOX_SCALE * (w - 2 * EDGE_MARGIN) / BASE_WIDTH : null);
    };
    update();
    // reagiert auch, wenn der Scrollbalken erst nach dem Laden erscheint
    const ro = new ResizeObserver(update);
    ro.observe(document.documentElement);
    window.addEventListener('resize', update);
    return () => { ro.disconnect(); window.removeEventListener('resize', update); };
  }, []);

  return (
    <section id="recent" className="w-full py-6 md:py-10 px-4 md:px-16 lg:px-0 border-t border-[#222222] relative">
      
      {/* Main Container */}
      <div style={desktopZoom ? { zoom: desktopZoom, width: BASE_WIDTH - 2 * CONTENT_SHIFT, margin: '0 auto' } : undefined}>
      <div style={desktopZoom ? { width: 'auto', maxWidth: 'none', marginLeft: 40, marginRight: 40 + (40 - POSTER_EDGE_GAP), paddingLeft: 0, paddingRight: POSTER_EDGE_GAP } : undefined} className="w-full max-w-7xl mx-auto bg-[#141414]/80 backdrop-blur-md border border-[#262626] rounded-3xl p-4 sm:p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative">
        
        {/* Mobile: Überschrift mittig über Poster + Buttons */}
        <div className="md:hidden text-center mb-3">
            <span className="font-special font-light text-xs uppercase tracking-widest text-dr-red block mb-1">
                {RECENT_PROJECT.subtitle}
            </span>
            <h3 className="font-heading text-[34px] text-white uppercase tracking-tight leading-none">
                {RECENT_PROJECT.title}
            </h3>
        </div>

        {/* Mobile: Side-by-side row. Laptop (lg): 3 Spalten – Poster | Text (flexibel) | Behind the Scenes */}
        <div className="flex flex-row max-md:gap-3 max-md:items-stretch lg:grid lg:grid-cols-[244px_minmax(0,1fr)_244px] gap-4 sm:gap-6 md:gap-8 items-center lg:items-stretch">
          
          {/* 1. Poster Cover (A4 aspect ratio, object-cover, scale 1.4x from left-middle, 10% shift right, no border box wrapper) */}
          <div className="w-24 sm:w-32 max-md:w-[min(172.8px,46.08vw)] lg:col-span-1 shrink-0 flex flex-col items-center justify-center overflow-visible">
              <div className="w-full aspect-[1/1.414] overflow-visible cursor-pointer flex items-center justify-center" onClick={onReadMore}>
                  <img 
                      src={RECENT_PROJECT.poster} 
                      alt={RECENT_PROJECT.title} 
                      className="w-full h-full object-cover bg-black origin-left scale-[1.4] translate-x-[10%] lg:scale-[1.62] max-md:scale-100 max-md:translate-x-0 rounded-xl sm:rounded-2xl shadow-xl"
                  />
              </div>
          </div>

          {/* 2. Middle: Info, Buttons & Read More */}
          <div className="flex-1 lg:col-span-1 flex flex-col justify-center py-1 max-md:py-0 min-w-0">
              {/* mobil: volle Posterhöhe -> Watch Trailer oben bündig, Read More unten bündig, Full Movie mittig */}
              <div className="max-md:flex-1 max-md:flex max-md:flex-col">
                  <span className="max-md:hidden font-special font-light text-xs sm:text-sm lg:text-[13px] lg:-translate-y-2 uppercase tracking-widest text-dr-red block mb-1">
                      {RECENT_PROJECT.subtitle}
                  </span>
                  <h3 className="max-md:hidden font-heading text-xl sm:text-3xl md:text-5xl lg:text-[44px] lg:-translate-y-2 text-white uppercase tracking-tight mb-3 sm:mb-4 leading-tight">
                      {RECENT_PROJECT.title}
                  </h3>
                  
                  {/* Buttons Row */}
                  <div className="flex flex-wrap max-md:flex-col max-md:items-stretch max-md:flex-1 max-md:justify-between gap-2 sm:gap-4 mb-4 max-md:mb-0">
                      {/* Watch Trailer Button */}
                      <button
                          onClick={() => setIsPlayingTrailer(true)}
                          className="py-1.5 px-3 max-md:px-1.5 max-md:py-3.5 max-md:min-h-[64px] max-md:justify-center max-md:scale-[0.8] max-md:origin-top max-md:text-[18px] max-md:tracking-normal max-md:leading-tight max-md:rounded-2xl sm:py-2.5 sm:px-5 bg-[#1f1f1f] hover:bg-white hover:text-black text-white text-[10px] sm:text-xs uppercase tracking-wider font-special rounded-xl transition-all flex max-md:flex-col max-md:gap-0.5 md:gap-0 items-center gap-1.5 sm:gap-2 border border-[#333333]"
                      >
                          <span className="flex items-center gap-1.5 sm:gap-2"><svg className="max-md:w-[18px] max-md:h-[18px]" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>{lang === 'de' ? 'Trailer' : 'Watch'}</span></span>
                          {lang === 'en' && <span className="md:pl-[0.3em]">Trailer</span>}
                      </button>

                      {/* Watch Full Movie Button */}
                      <a
                          href={RECENT_PROJECT.fullMovieUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-1.5 px-3 max-md:px-1.5 max-md:py-3.5 max-md:min-h-[64px] max-md:justify-center max-md:scale-[0.8] max-md:origin-center max-md:text-[18px] max-md:tracking-normal max-md:leading-tight max-md:rounded-2xl sm:py-2.5 sm:px-6 bg-dr-red hover:bg-dr-red text-white text-[10px] sm:text-xs uppercase tracking-wider font-special rounded-xl transition-all flex max-md:flex-col max-md:gap-0.5 md:gap-0 items-center gap-1.5 sm:gap-2 shadow-lg hover:opacity-95"
                      >
                          <span className="whitespace-nowrap">{lang === 'de' ? 'Ganzer' : 'Watch Full'}</span>
                          <span className="flex items-center gap-1.5 sm:gap-2 md:pl-[0.3em]"><span>{lang === 'de' ? 'Film' : 'Movie'}</span><svg className="max-md:w-[16px] max-md:h-[16px]" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></span>
                      </a>

                      {/* Read More – nur mobil, rechts neben dem Poster, gleiche Optik, etwas hellere Füllung */}
                      <button
                          onClick={onReadMore}
                          className="md:hidden scale-[0.8] origin-bottom px-1.5 py-3.5 min-h-[64px] justify-center bg-[#2a2a2a] hover:bg-white hover:text-black text-white text-[18px] uppercase tracking-normal leading-tight font-special rounded-2xl transition-all flex flex-col gap-0.5 items-center border border-[#3a3a3a]"
                      >
                          <span>Read</span>
                          <span className="flex items-center gap-1.5"><span>More</span><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg></span>
                      </button>
                  </div>

                  {/* Read More Button moved up here in the middle column */}
                  <div className="hidden lg:flex items-center">
                      <button
                          onClick={onReadMore}
                          className="py-1.5 px-3 sm:py-2.5 sm:px-5 bg-[#1f1f1f] hover:bg-white hover:text-black text-white text-[10px] sm:text-xs uppercase tracking-wider font-special rounded-xl transition-all border border-[#333333] flex items-center gap-1.5 sm:gap-2"
                      >
                          <span>Read More</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                      </button>
                  </div>
              </div>
          </div>

          {/* 3. Right: Smaller Behind the Scenes space (lg:col-span-3) */}
          <div className="hidden lg:flex lg:col-span-1 flex-col justify-between bg-[#161616]/90 border border-[#262626] rounded-2xl p-5">
              <div>
                  <h4 className="font-special font-light text-base text-white uppercase mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-dr-red animate-pulse"></span>
                      Behind the Scenes
                  </h4>
                  <p className="font-special font-light text-xs text-white/60 leading-relaxed mb-3">
                      {RECENT_PROJECT.behindTheScenesText}
                  </p>
              </div>
              <div className="w-full aspect-video rounded-xl bg-[#222222] border border-[#333333] flex items-center justify-center overflow-hidden relative group cursor-pointer" onClick={onReadMore}>
                  <span className="font-special font-light text-[10px] text-white/40 tracking-wider uppercase group-hover:text-white transition-colors">
                      Explore Gallery & BTS →
                  </span>
              </div>
          </div>

        </div>

        {/* Read More Button for Mobile */}
        <div className="w-full flex max-md:hidden lg:hidden justify-center mt-3 pt-3 border-t border-[#222222]">
            <button
                onClick={onReadMore}
                className="py-1.5 px-3 max-md:py-3 max-md:px-6 max-md:text-[20px] max-md:rounded-3xl max-md:gap-3 bg-[#1f1f1f] hover:bg-white hover:text-black text-white text-[10px] uppercase tracking-wider font-special rounded-xl transition-all border border-[#333333] flex items-center gap-1.5"
            >
                <span>Read More</span>
                <svg className="max-md:w-6 max-md:h-6" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
            </button>
        </div>

      </div>
      </div>

      {/* Trailer Modal Overlay */}
      {isPlayingTrailer && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8 animate-fadeIn">
              <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-[#333333] shadow-2xl">
                  <button 
                      onClick={() => setIsPlayingTrailer(false)}
                      className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/70 hover:bg-dr-red text-white rounded-full flex items-center justify-center transition-colors text-xl font-heading"
                  >
                      ✕
                  </button>
                  <video
                      src={RECENT_PROJECT.trailerVideoUrl}
                      title="Auf den letzten Blick - Trailer"
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full bg-black"
                  />
              </div>
          </div>
      )}

    </section>
  );
};

export default RecentWork;
