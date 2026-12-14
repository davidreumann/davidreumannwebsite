import React, { useEffect, useRef, useState } from 'react';
import { RECENT_PROJECT as RECENT_RAW } from '../utils/constants';
import { useLang } from '../utils/i18n';
import { Html5VideoPlayer, VideoPlayerHandle } from './Html5VideoPlayer';

interface RecentDetailProps {
  onBack: () => void;
}

const RecentDetail: React.FC<RecentDetailProps> = ({ onBack }) => {
  const videoRef = useRef<VideoPlayerHandle>(null);
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const { t, localizeRecent } = useLang();
  const RECENT_PROJECT = localizeRecent(RECENT_RAW);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pattern-dark pt-24 max-md:pt-4 pb-16 px-4 md:px-12 flex flex-col items-center animate-fadeIn relative">
      
      {/* Poster Modal Overlay */}
      {showPosterModal && (
          <div 
              onClick={() => setShowPosterModal(false)}
              className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-fadeIn"
          >
              <div 
                  onClick={() => setShowPosterModal(false)}
                  className="relative max-w-xl w-[85%] md:w-auto max-h-[90vh] aspect-[1/1.414] overflow-hidden rounded-2xl shadow-2xl border border-[#333333] cursor-pointer flex items-center justify-center bg-black"
              >
                  <img 
                      src={RECENT_PROJECT.poster} 
                      alt={RECENT_PROJECT.title} 
                      className="w-full h-full object-contain"
                  />
              </div>
          </div>
      )}

      {/* Movie Stills vergrößert (Klick auf die Stills) */}
      {zoomSrc && (
          <div
              onClick={() => setZoomSrc(null)}
              className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 md:p-6 cursor-zoom-out animate-fadeIn"
          >
              <img
                  src={zoomSrc}
                  alt="Auf den letzten Blick"
                  className="w-auto h-auto max-w-[96vw] max-h-[92vh] rounded-xl border border-[#333333] shadow-2xl"
              />
          </div>
      )}

      {/* Navigation */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-8">
          <button 
              onClick={onBack}
              className="font-heading text-xl md:text-2xl text-white hover:text-gray-400 uppercase flex items-center gap-2"
          >
              ← {t('back')}
          </button>
      </div>

      {/* Hero Media Section */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 max-md:gap-0 lg:gap-12 items-stretch mb-12 max-md:mb-0 min-h-[1050px] max-md:min-h-0 lg:min-h-0">
          
          {/* Left Side: Header + Buttons Right Next To It, Description, Trailer */}
          <div className="lg:col-span-7 flex flex-col justify-between relative z-20 pr-0 lg:pr-4 pl-6 sm:pl-8 max-md:pl-0 lg:pl-0">
              <div className="mb-6 max-md:flex max-md:flex-col">
                  {/* Title & Buttons in a Flex Row (Watch Full Movie on the right side next to title) */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 max-md:contents">
                      <div>
                          <span className="font-special font-light text-sm uppercase tracking-widest text-dr-red block mb-1">
                              {RECENT_PROJECT.subtitle}
                          </span>
                          <h1 className="font-heading text-4xl md:text-5xl text-white uppercase tracking-tight">
                              {RECENT_PROJECT.title}
                          </h1>
                          <div className="font-special font-light text-sm md:text-base text-white/70 lowercase mt-1">
                              {t('role')}
                          </div>
                      </div>

                      {/* Watch Full Movie button scaled up 1.5x */}
                      <div className="flex flex-wrap items-center gap-3 shrink-0 max-md:order-3">
                          <a
                              href={RECENT_PROJECT.fullMovieUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-4 px-8 md:py-5 md:px-10 bg-dr-red hover:bg-dr-red text-white text-base md:text-lg uppercase tracking-wider font-special rounded-2xl transition-all flex items-center gap-3 shadow-xl hover:opacity-95"
                          >
                              <span>{t('watchFullMovie')}</span>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                          </a>
                      </div>
                  </div>

                  {/* Description below */}
                  <p className="whitespace-pre-line font-special font-light text-base md:text-lg leading-relaxed text-white/80 mb-3 max-md:order-2 max-md:mt-4 max-md:mb-5">
                      {RECENT_PROJECT.description}
                  </p>
              </div>

              {/* Trailer Video Player Preview */}
              <div className="w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#333333] relative shadow-2xl">
                  <Html5VideoPlayer 
                    src={RECENT_PROJECT.trailerVideoUrl}
                    title="Auf den letzten Blick - Trailer"
                    label="Trailer"
                    poster={RECENT_PROJECT.thumbnail}
                    isActive={true}
                    onPlay={() => {}}
                    ref={videoRef}
                  />
              </div>
          </div>

          {/* Right Side: Poster scaled up 1.3x on desktop, sized and shifted per annotations on mobile */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative z-10 py-6 max-md:py-0 lg:py-0">
              <div 
                  onClick={() => setShowPosterModal(true)}
                  className="w-[52.5%] max-w-[165px] lg:max-w-[280px] max-md:w-[66.24vw] max-md:max-w-none max-md:my-6 max-md:origin-center relative rounded-2xl overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-[#333333] aspect-[1/1.414] flex items-center justify-center transform origin-right scale-100 lg:scale-[1.95] my-2 lg:my-0 translate-x-[5%] max-md:translate-x-0 lg:translate-x-0 cursor-pointer hover:opacity-95 transition-opacity"
              >
                  <img 
                      src={RECENT_PROJECT.poster} 
                      alt={RECENT_PROJECT.title} 
                      className="w-full h-full object-cover"
                  />
              </div>
          </div>

      </div>

      {/* Movie Stills, Premiere & Behind the Scenes
          Mobile: Movie Stills → Premiere → Behind the Scenes (untereinander, per order)
          Desktop: links eigene Spalte Behind the Scenes (Fotos neben Stills, B-Roll neben Premiere),
                   Trennlinie, rechts Movie Stills und darunter Premiere */}
      <div className="w-full max-w-6xl bg-[#161616] border border-[#262626] rounded-2xl p-6 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.45fr)_1px_minmax(0,1fr)] md:gap-x-8">
              {/* Behind the Scenes (links) */}
              <h3 className="font-heading text-2xl md:text-3xl text-white uppercase mb-4 md:mb-6 order-5 md:order-none md:col-start-1 md:row-start-1">
                  Behind the Scenes
              </h3>
              <img
                  src={RECENT_PROJECT.btsPhotos}
                  alt="Behind the Scenes – Fotos vom Set"
                  className="w-full aspect-[3/4] md:aspect-auto md:h-0 md:min-h-full object-cover rounded-xl border border-[#333333] bg-black mb-4 md:mb-0 order-6 md:order-none md:col-start-1 md:row-start-2"
              />
              <video
                  src={RECENT_PROJECT.btsVideo}
                  title="Behind the Scenes – B-Roll"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full aspect-[3/4] md:aspect-auto md:h-0 md:min-h-full object-cover rounded-xl border border-[#333333] bg-black order-7 md:order-none md:col-start-1 md:row-start-4"
              />

              {/* Trennlinie (nur Desktop) */}
              <div className="hidden md:block w-px bg-[#333333] md:col-start-2 md:row-start-1 md:row-span-4" />

              {/* Movie Stills (rechts oben) */}
              <h3 className="font-heading text-2xl md:text-3xl text-white uppercase mb-4 md:mb-6 order-1 md:order-none md:col-start-3 md:row-start-1">
                  Movie Stills
              </h3>
              <img
                  src={RECENT_PROJECT.movieStills}
                  alt="Movie Stills – Auf den letzten Blick"
                  loading="lazy"
                  onClick={() => setZoomSrc(RECENT_PROJECT.movieStills)}
                  className="w-full aspect-video object-cover rounded-xl border border-[#333333] bg-black cursor-zoom-in hover:opacity-95 transition-opacity mb-8 md:mb-0 order-2 md:order-none md:col-start-3 md:row-start-2"
              />

              {/* Premiere (rechts unten) */}
              <h3 className="font-heading text-2xl md:text-3xl text-white uppercase mb-4 md:mb-6 md:mt-10 order-3 md:order-none md:col-start-3 md:row-start-3">
                  Premiere
              </h3>
              <img
                  src={RECENT_PROJECT.premierePhotos}
                  alt="Premiere – Auf den letzten Blick"
                  loading="lazy"
                  onClick={() => setZoomSrc(RECENT_PROJECT.premierePhotos)}
                  className="w-full aspect-[3/2] object-cover rounded-xl border border-[#333333] bg-black cursor-zoom-in hover:opacity-95 transition-opacity mb-8 md:mb-0 order-4 md:order-none md:col-start-3 md:row-start-4"
              />
          </div>
      </div>

    </div>
  );
};

export default RecentDetail;
