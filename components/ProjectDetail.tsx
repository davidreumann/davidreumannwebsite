import React, { useEffect, useState, useRef } from 'react';
import { PROJECTS } from '../utils/constants';
import { Html5VideoPlayer, VideoPlayerHandle } from './Html5VideoPlayer';
import { useLang } from '../utils/i18n';
import { useDesktopVideoWidth } from '../utils/videoSize';

interface ProjectDetailProps {
  project: typeof PROJECTS[0];
  onBack: () => void;
}

// Jedes Bild wird in seinem echten Seitenverhältnis angezeigt (3:2, 4:3, 5:4 …) – keine schwarzen Balken.
// Querformat: volle Spaltenbreite, Höhe ergibt sich aus dem Format. Hochformat: schmaler, zentriert.
const ResponsiveGalleryImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [ratio, setRatio] = useState<number | null>(null); // Breite / Höhe
  const isPortrait = ratio !== null && ratio < 1;

  return (
    <div 
      className={`w-full rounded-2xl overflow-hidden bg-black border border-[#262626] shadow-2xl transition-all duration-300 ${isPortrait ? 'max-w-md mx-auto' : ''}`}
      style={{ aspectRatio: ratio ? `${ratio}` : '3 / 2' }}
    >
      <img 
        src={src} 
        alt={alt} 
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth && img.naturalHeight) {
            setRatio(img.naturalWidth / img.naturalHeight);
          }
        }}
        className="w-full h-full object-cover block"
        loading="lazy"
      />
    </div>
  );
};

// ------------------------------------------------------------------
// Einheitlicher Projekt-Aufbau (Vorbild: Rare Humans):
//   ganz oben Überschrift (Art + Titel), dann alle Medien, ganz unten die Project-Details-Box.
// ------------------------------------------------------------------
const ProjectHeader: React.FC<{ project: typeof PROJECTS[0]; onBack: () => void }> = ({ project, onBack }) => {
  const { t } = useLang();
  return (
  <div className="w-full max-w-[97vw] flex flex-col md:flex-row justify-between items-start md:items-center mb-12 max-md:mb-5 md:mb-4 gap-6 max-md:gap-4 relative z-30 px-2">
      <button 
          onClick={onBack}
          className="font-heading text-xl max-md:text-[36px] max-md:py-2 max-md:pr-4 max-md:leading-none md:text-2xl text-white hover:text-gray-400 uppercase flex items-center gap-2"
      >
          ← {t('back')}
      </button>
      <div className="flex flex-col min-w-0">
          <span className="font-special font-light text-xs md:text-sm uppercase tracking-widest text-dr-red mb-1">
              {project.subtitle}
          </span>
          <h1 className="font-heading text-3xl md:text-5xl text-white uppercase tracking-tight">
              {project.title}
          </h1>
      </div>
      {/* Platzhalter in Breite des Back-Buttons, damit der Titel mittig steht */}
      <span aria-hidden="true" className="hidden md:flex invisible font-heading text-xl md:text-2xl uppercase items-center gap-2">← {t('back')}</span>
  </div>
);
};

const ProjectDetailsBox: React.FC<{ project: typeof PROJECTS[0] }> = ({ project }) => {
  const { t } = useLang();
  const meta = [project.subtitle, (project as any).artist, (project as any).year].filter(Boolean) as string[];
  return (
    <div className="w-full max-w-4xl bg-[#141414] border border-[#262626] rounded-3xl p-8 max-md:p-6 md:p-12 shadow-2xl z-20 text-center flex flex-col items-center">
        <span className="font-special font-light text-xs uppercase tracking-widest text-dr-red mb-2 max-md:mb-1">
            {t('projectDetails')}
        </span>
        <h2 className="font-heading text-2xl md:text-4xl text-white uppercase tracking-tight mb-4 max-md:mb-2">
            {project.title}
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-special font-light text-sm md:text-base text-gray-400 lowercase mb-6 max-md:mb-3 justify-center">
            {meta.map((m, i) => (
                <React.Fragment key={i}>
                    {i > 0 && <span>•</span>}
                    <span>{m}</span>
                </React.Fragment>
            ))}
        </div>
        <p className="font-special font-light text-base md:text-lg leading-relaxed text-white/80 max-w-2xl">
            {project.description}
        </p>
    </div>
  );
};

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project: rawProject, onBack }) => {
  const { t, localizeProject } = useLang();
  const project = localizeProject(rawProject);
  const desktopVideoWidth = useDesktopVideoWidth();
  const isSingleLandscapeVideo = !!((project as any).videoUrl || (project as any).youtubeId) && !(project as any).portrait && !(project as any).reels && !(project.images && project.images.length > 0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'video' | 'photo'>('video');
  // Default active reel is index 1 (the middle one)
  const [activeReelIndex, setActiveReelIndex] = useState(1);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const videoRefs = useRef<(VideoPlayerHandle | null)[]>([]);

  // Scroll to top when mounting
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nextImage = () => {
    if (project.images) {
        setCurrentImageIndex((prev) => (prev + 1) % project.images!.length);
    }
  };

  const prevImage = () => {
    if (project.images) {
        setCurrentImageIndex((prev) => (prev - 1 + project.images!.length) % project.images!.length);
    }
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextImage();
    }
    if (isRightSwipe) {
      prevImage();
    }
  };

  // Special layout for Melancholiewerke (id: 3), Pepe Culture Club (id: 9) and Gasthof Sonnenheim (id: 11) with optional video on top, description below, and responsive 3:2/2:3 editorial gallery underneath
  if ((project.id === 3 || project.id === 9 || project.id === 11) && project.images && project.images.length > 0) {
    return (
      <div className="min-h-screen max-md:min-h-0 max-md:flex-1 pattern-dark pt-24 max-md:pt-4 md:pt-8 pb-20 max-md:pb-6 px-4 md:px-8 flex flex-col items-center animate-fadeIn relative">
        
        <ProjectHeader project={project} onBack={onBack} />

        {/* Video Player (if available) */}
        {project.videoUrl && (
            <div style={desktopVideoWidth ? { width: desktopVideoWidth, maxWidth: 'none', marginLeft: 0, marginRight: 0 } : undefined} className="shrink-0 w-full max-md:w-screen max-md:max-w-none max-md:mx-[calc(50%-50vw)] max-w-6xl lg:max-w-7xl aspect-video mx-auto mb-12">
                <Html5VideoPlayer 
                  src={(project as any).videoUrl} 
                  title={project.title} 
                  flushMobile
                  isActive={true}
                  onPlay={() => {}}
                  ref={el => { videoRefs.current[0] = el; }}
                />
            </div>
        )}

        {/* Editorial Photo Gallery with auto-detected landscape/portrait aspect ratio and staggered vertical offsets */}
        {/* Pepe Culture Club (9) & Gasthof Sonnenheim (11): Fotos fast randlos, vertikaler Abstand ~2/3 */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-12 md:gap-x-16 mb-20 z-20 ${(project.id === 9 || project.id === 11)
            ? 'w-[calc(100%+20px)] md:w-[calc(100%+40px)] max-w-none px-0 gap-y-4 md:gap-y-[43px]'
            : 'w-full max-w-full gap-y-6 md:gap-y-16 px-6 md:px-16'}`}>
            {project.images.map((imgUrl, idx) => {
                const staggerClass = idx % 2 === 1 ? 'md:translate-y-24' : '';

                return (
                    <div key={idx} className={`w-full ${staggerClass}`}>
                        <ResponsiveGalleryImage src={imgUrl} alt={`${project.title} - ${idx + 1}`} />
                    </div>
                );
            })}
        </div>

        <ProjectDetailsBox project={project} />

      </div>
    );
  }

  // Special layout for Rare Humans Shoe Campaign (id: 14) with editorial staggered grid, object-cover, row order 1 to 18
  if (project.id === 14 && project.images && project.images.length > 0) {
    return (
      <div className="min-h-screen max-md:min-h-0 max-md:flex-1 pattern-dark pt-24 max-md:pt-4 pb-20 max-md:pb-6 px-2 md:px-8 flex flex-col items-center animate-fadeIn relative">
        
        {/* Top Header & Navigation & Video Asset Box top right */}
        <div className="w-full max-w-[97vw] flex flex-col md:flex-row justify-between items-start md:items-center mb-12 max-md:mb-6 gap-6 max-md:gap-4 relative z-30 px-2">
            <button 
                onClick={onBack}
                className="font-heading text-xl max-md:text-[36px] max-md:py-2 max-md:pr-4 max-md:leading-none md:text-2xl text-white hover:text-gray-400 uppercase flex items-center gap-2"
            >
                ← {t('back')}
            </button>

            {/* Mobil: Titel und Video-Asset-Button nebeneinander. Desktop: Button (größer) direkt unter dem Titel,
                absolut positioniert, damit Titel und Bilder nicht verrutschen. */}
            <div className="w-full flex flex-row items-center justify-between gap-3 md:w-auto md:block">
            {/* Title in center/left */}
            <div className="flex flex-col min-w-0">
                <span className="font-special font-light text-xs md:text-sm uppercase tracking-widest text-dr-red mb-1">
                    {project.subtitle}
                </span>
                <h1 className="font-heading text-3xl md:text-5xl text-white uppercase tracking-tight">
                    {project.title}
                </h1>
            </div>

            {/* Top Right: Video Asset Box / Button */}
            <div 
                onClick={() => setShowVideoModal(true)}
                className="bg-[#1a1a1a]/90 hover:bg-[#252525] border border-[#333333] hover:border-white/50 rounded-2xl p-4 max-md:p-3 max-md:gap-2 md:absolute md:top-full md:left-1/2 md:-translate-x-1/2 md:mt-2 md:p-4 md:gap-4 md:whitespace-nowrap cursor-pointer shadow-xl transition-all flex items-center gap-3 group shrink-0"
            >
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-dr-red/20 group-hover:bg-dr-red flex items-center justify-center transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-dr-red group-hover:text-white transition-colors"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div className="flex flex-col text-left">
                    <span className="font-special font-light text-[10px] md:text-xs text-white/50 uppercase tracking-wider">Campaign Media</span>
                    <span className="font-special font-medium text-xs md:text-base text-white uppercase tracking-wide group-hover:underline">Video Assets [2] →</span>
                </div>
            </div>
            </div>

            {/* Desktop-Platzhalter in alter Button-Größe: hält den Titel an seiner bisherigen Position */}
            <div aria-hidden="true" className="hidden md:flex invisible rounded-2xl p-4 items-center gap-3 shrink-0 border border-transparent">
                <div className="w-10 h-10" />
                <div className="flex flex-col text-left">
                    <span className="font-special font-light text-[10px] uppercase tracking-wider">Campaign Media</span>
                    <span className="font-special font-medium text-xs md:text-sm uppercase tracking-wide">Video Assets [2] →</span>
                </div>
            </div>
        </div>

        {/* Video Assets Modal Popup */}
        {showVideoModal && (
            <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12 animate-fadeIn">
                <div className="relative w-full max-w-5xl bg-[#141414] rounded-3xl p-6 md:p-10 border border-[#333333] shadow-2xl flex flex-col gap-8 max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="font-special text-xs uppercase tracking-widest text-dr-red">Rare Humans</span>
                            <h3 className="font-heading text-2xl md:text-3xl text-white uppercase">Video Assets</h3>
                        </div>
                        <button 
                            onClick={() => setShowVideoModal(false)}
                            className="w-10 h-10 rounded-full bg-black/50 hover:bg-dr-red text-white flex items-center justify-center text-xl font-heading transition-colors"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {((project as any).videoAssets).map((asset: { videoUrl: string; title: string }, idx: number) => (
                            <div key={idx} className="flex flex-col gap-3">
                                <h4 className="font-special font-light text-sm md:text-base text-white uppercase tracking-wider">
                                    {asset.title}
                                </h4>
                                <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg border border-[#333333] relative">
                                    <Html5VideoPlayer 
                                      src={asset.videoUrl} 
                                      title={asset.title} 
                                      isActive={true}
                                      onPlay={() => {}}
                                      ref={el => { videoRefs.current[idx] = el; }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* Main Foreground: 3 columns on desktop, 1 on mobile, aspect-[2/3] for all images with staggered vertical offsets */}
        <div className="w-full max-w-[95vw] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mb-20 z-25 px-2">
            {project.images.map((imgUrl, idx) => {
                const staggerClass = idx % 3 === 1 ? 'md:translate-y-12' : idx % 3 === 2 ? 'md:-translate-y-10' : '';

                return (
                    <div 
                        key={idx} 
                        className={`w-full rounded-2xl overflow-hidden bg-black border border-[#262626] shadow-2xl transition-all duration-300 aspect-[2/3] ${staggerClass}`}
                    >
                        <img 
                            src={imgUrl} 
                            alt={`${project.title} - ${idx + 1}`} 
                            className="w-full h-full object-cover block"
                            loading="lazy"
                        />
                    </div>
                );
            })}
        </div>

        {/* Bottom Section: Project Details */}
        <ProjectDetailsBox project={project} />

      </div>
    );
  }

  return (
    <div className="min-h-screen max-md:min-h-0 max-md:flex-1 pattern-dark pt-24 max-md:pt-4 md:pt-8 pb-12 max-md:pb-4 px-4 md:px-8 flex flex-col items-center animate-fadeIn">
      
      {/* Mobil, nur ein Querformat-Video: Kopf oben, Details unten, Video exakt mittig dazwischen */}
      <div className={`w-full flex flex-col items-center ${isSingleLandscapeVideo ? 'max-md:flex-[1_1_0px]' : ''}`}>
        <ProjectHeader project={project} onBack={onBack} />
      </div>

      {/* Media Container (Video or Gallery) */}
      <div className={`w-full mb-16 ${isSingleLandscapeVideo ? 'max-md:mb-0' : 'max-md:mb-5'} md:mb-20 relative flex flex-col md:flex-row gap-4 items-center justify-center max-w-6xl`}>
          {(project as any).reels ? (
              <>
              {/* Mobil: Mini-Katalog (3 Standbilder) + immer nur das ausgewählte Reel, randlos */}
              <div className="md:hidden w-screen flex flex-col items-center gap-4">
                  <div className="flex gap-3 justify-center px-4">
                      {((project as any).reels as string[]).map((reelUrl, idx) => (
                          <button
                              key={idx}
                              onClick={() => setActiveReelIndex(idx)}
                              aria-label={`Reel ${idx + 1} anzeigen`}
                              className={`w-[64px] aspect-[9/16] rounded-lg overflow-hidden bg-black border-2 transition-all ${activeReelIndex === idx ? 'border-white opacity-100 scale-105' : 'border-[#333333] opacity-50'}`}
                          >
                              <video src={`${reelUrl}#t=0.5`} muted playsInline preload="metadata" className="w-full h-full object-cover pointer-events-none" />
                          </button>
                      ))}
                  </div>
                  <div className="w-[90vw] aspect-[9/16] bg-black rounded-xl overflow-hidden">
                      <Html5VideoPlayer
                        key={activeReelIndex}
                        src={(project as any).reels[activeReelIndex]}
                        title={`Reel ${activeReelIndex + 1}`}
                        isActive={true}
                        onPlay={() => {}}
                      />
                  </div>
              </div>

              {/* Desktop: feste Höhe (= Höhe des großen Reels inkl. scale-105), damit beim Wechsel nichts nach oben/unten springt */}
              <div className="hidden w-full md:flex flex-col md:flex-row gap-8 items-center justify-center md:aspect-[1/0.924] lg:aspect-[1/0.832]">
                  {((project as any).reels).map((reelUrl: string, idx: number) => {
                      const isCenter = activeReelIndex === idx;
                      // Order array to render side reels then center reel, or map normally with proper z-index/order
                      return (
                          <div 
                            key={idx}
                            className={`relative rounded-xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] transition-all duration-700 ease-in-out bg-black aspect-[9/16] ${isCenter ? 'w-[90%] md:w-[49.5%] lg:w-[44.55%] h-auto cursor-default z-20 scale-105 order-2' : idx < activeReelIndex ? 'w-[60%] md:w-[28%] lg:w-[24%] h-auto cursor-pointer group opacity-60 hover:opacity-100 z-10 order-1' : 'w-[60%] md:w-[28%] lg:w-[24%] h-auto cursor-pointer group opacity-60 hover:opacity-100 z-10 order-3'}`}
                            onClick={() => {
                                if (activeReelIndex !== idx) {
                                    // Pause previous video
                                    if (videoRefs.current[activeReelIndex]) {
                                        videoRefs.current[activeReelIndex]?.pause();
                                    }
                                    setActiveReelIndex(idx);
                                }
                            }}
                          >
                              <Html5VideoPlayer 
                                src={reelUrl} 
                                title={`Reel ${idx + 1}`} 
                                isActive={isCenter}
                                onPlay={() => {
                                    if (activeReelIndex !== idx) {
                                        if (videoRefs.current[activeReelIndex]) {
                                            videoRefs.current[activeReelIndex]?.pause();
                                        }
                                        setActiveReelIndex(idx);
                                    }
                                }}
                                ref={el => { videoRefs.current[idx] = el; }}
                              />
                          </div>
                      );
                  })}
              </div>
              </>
          ) : (project as any).videoUrl && (project as any).portrait ? (
              /* Einzelnes Hochformat-Video: gleiche Größe wie das große Reel bei Keshia (Mobile 90vw, Desktop 49,5 % / 44,55 % · 1,05) */
              <div className="w-full flex justify-center">
                  <div className="relative w-[90vw] md:w-[51.98%] lg:w-[46.78%] aspect-[9/16] rounded-xl overflow-hidden bg-black shadow-[20px_20px_60px_rgba(0,0,0,0.6)]">
                      <Html5VideoPlayer 
                        src={(project as any).videoUrl} 
                        title={project.title} 
                        isActive={true}
                        onPlay={() => {}}
                        ref={el => { videoRefs.current[0] = el; }}
                      />
                  </div>
              </div>
          ) : (project as any).videoUrl ? (
              <div style={desktopVideoWidth ? { width: desktopVideoWidth, maxWidth: 'none', marginLeft: 0, marginRight: 0 } : undefined} className="shrink-0 w-full max-md:w-screen max-md:max-w-none max-md:mx-[calc(50%-50vw)] max-w-6xl lg:max-w-7xl aspect-video mx-auto my-6 max-md:my-0 md:mt-0">
                  <Html5VideoPlayer 
                    src={(project as any).videoUrl} 
                    title={project.title} 
                    flushMobile
                    isActive={true}
                    onPlay={() => {}}
                    ref={el => { videoRefs.current[0] = el; }}
                  />
              </div>
          ) : (project as any).youtubeId ? (
              /* YouTube-Video (poserboi): gleiche Größe/Position wie die anderen Querformat-Videos */
              <div style={desktopVideoWidth ? { width: desktopVideoWidth, maxWidth: 'none', marginLeft: 0, marginRight: 0 } : undefined} className="shrink-0 w-full max-md:w-screen max-md:max-w-none max-md:mx-[calc(50%-50vw)] max-w-6xl lg:max-w-7xl aspect-video mx-auto my-6 max-md:my-0 md:mt-0 bg-black rounded-xl max-md:rounded-none overflow-hidden border border-[#333333] max-md:border-x-0">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${(project as any).youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                    title={project.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
              </div>
          ) : project.images && project.images.length > 0 ? (
              // Image Gallery Only
              <div 
                className="w-full h-full relative bg-black rounded-xl shadow-[20px_20px_60px_rgba(0,0,0,0.6)] overflow-hidden group"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                  <img 
                    src={project.images[currentImageIndex]} 
                    alt={`${project.title} - ${currentImageIndex + 1}`} 
                    className="w-full h-full object-contain"
                  />
                  
                  {project.images.length > 1 && (
                      <>
                        <button 
                            onClick={(e) => { e.stopPropagation(); prevImage(); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); nextImage(); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                        
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {project.images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'}`}
                                />
                            ))}
                        </div>
                      </>
                  )}
              </div>
          ) : (
              <div className="w-full h-full bg-[#222222] rounded-xl shadow-[20px_20px_60px_rgba(0,0,0,0.6)] flex items-center justify-center relative overflow-hidden">
                  <span className="text-white/30 font-special font-light text-2xl">Media Coming Soon</span>
              </div>
          )}
      </div>

      {/* Project Details */}
      <div className={`w-full flex flex-col items-center ${isSingleLandscapeVideo ? 'max-md:flex-[1_1_0px] max-md:justify-end' : ''}`}>
        <ProjectDetailsBox project={project} />
      </div>

    </div>
  );
};

export default ProjectDetail;