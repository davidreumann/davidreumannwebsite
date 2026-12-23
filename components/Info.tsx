import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../utils/constants';
import { useLang } from '../utils/i18n';

// Simple Icon Components
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const InstaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const INFO_BTS_VIDEO = 'https://videos.davidreumann.com/infopagebtsdavid.mp4'; // 4:5, Loop
const INFO_BTS_CLASS = 'aspect-[4/5] object-cover rounded-lg border border-[#333333] bg-black shadow-lg rotate-[3deg] pointer-events-none';

const Info: React.FC = () => {
  const { lang } = useLang();
  const [isMobile, setIsMobile] = useState(false);
  const [activeQA, setActiveQA] = useState(0);
  const [showQAList, setShowQAList] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLImageElement>(null);
  // Desktop-BTS-Loop: liegt direkt unter der Q&A-Box, so tief wie nötig, damit es auch bei der längsten Antwort nicht überlappt
  const qaBoxRef = useRef<HTMLDivElement>(null);
  const qaContentRef = useRef<HTMLDivElement>(null);
  const qaMeasureRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const btsVideoRef = useRef<HTMLVideoElement>(null);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowOverlay(true);
        }
      },
      { threshold: 0.2 }
    );

    if (portraitRef.current) {
      observer.observe(portraitRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Dynamic positioning for Desktop/Landscape Overlay
  useEffect(() => {
    const updatePosition = () => {
        if (!portraitRef.current || !overlayRef.current || !sectionRef.current) return;
        
        // Check if overlay is visible (desktop/landscape only)
        const style = window.getComputedStyle(overlayRef.current);
        if (style.display === 'none') return;

        const sectionRect = sectionRef.current.getBoundingClientRect();
        const portraitRect = portraitRef.current.getBoundingClientRect();
        const overlayHeight = overlayRef.current.offsetHeight;
        const portraitHeight = portraitRect.height;

        // Calculate top relative to section
        // We want Overlay Bottom = Portrait Top - (Portrait Height * 0.05) (Gap of 5%)
        // Overlay Top = Portrait Top - (Portrait Height * 0.05) - Overlay Height
        
        const relativePortraitTop = portraitRect.top - sectionRect.top;
        const targetTop = relativePortraitTop - (portraitHeight * 0.05) - overlayHeight;

        overlayRef.current.style.top = `${targetTop}px`;
    };

    // Observers
    const resizeObserver = new ResizeObserver(updatePosition);
    if (portraitRef.current) resizeObserver.observe(portraitRef.current);
    if (overlayRef.current) resizeObserver.observe(overlayRef.current);
    if (sectionRef.current) resizeObserver.observe(sectionRef.current);
    
    window.addEventListener('resize', updatePosition);
    
    // Initial call
    const timeout = setTimeout(updatePosition, 100);

    return () => {
        resizeObserver.disconnect();
        window.removeEventListener('resize', updatePosition);
        clearTimeout(timeout);
    };
  }, []);

  const qaDataEn = [
    {
      question: "and you are?",
      title: "c'est moi.",
      answer: <>
        My name is David — I'm a videographer, photographer, and creative director based in Munich.<br/><br/>
        Films, videos, photos – they've fascinated me since I was a kid, and at 15 I thought: why not make them myself?<br/>
        And since I can't pick just one, I like jumping between very different projects: music videos, brand campaigns, events, short films …<br/><br/>
        Whatever the project, I want it to look like you and still carry my signature.
        <div className="w-full h-px bg-[#333333] mt-4"></div>
      </>
    },
    {
      question: "and you do?",
      answer: <>
        I support you from concept to final delivery.<br/>
        Creative direction, cinematography, editing, effects and color grading, all from one person.
        <br/><br/>
        my services include:
        <br/><br/>
        <ul className="list-none pl-0 space-y-1">
            <li>- photo and video campaigns</li>
            <li>- event coverage & aftermovies</li>
            <li>- brand films & social media content</li>
            <li>- portrait, product and event photography</li>
            <li>- music videos</li>
            <li>- shortfilm and documentary projects</li>
        </ul>
        <br/>
        I’m interested in strong ideas, regardless of format.<br/>
        It usually starts with a quick call about your idea, from there I take care of concept, shoot and edit.<br/>
        Budget, gear, travel – it all depends on the project, so just{' '}
        <a href="mailto:info@davidreumann.com" className="text-white underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity">tell me</a>{' '}
        what you have in mind.
      </>
    },
    {
      label: "and what if I have this really cool idea …",
      question: "and what if I have this really cool idea and I need really good videos and photos for it and I have so many ideas in my head and I really want to make it happen, is that even possible, like, theoretically, that we do this together and it all turns out cool, and can I just send you an email?",
      answer: <>
        <a href="mailto:info@davidreumann.com" className="text-white underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity">yess</a>
      </>
    }
  ];

  const qaDataDe = [
    {
      question: "und du bist?",
      title: "c'est moi.",
      answer: <>
        Ich bin David – Videograf, Fotograf und Creative Director aus München.<br/><br/>
        Filme, Videos, Fotos – das hat mich schon als Kind fasziniert, und mit 15 dachte ich mir: Warum nicht selbst machen?<br/>
        Und weil mich nicht nur eins davon packt, springe ich gern zwischen ganz unterschiedlichen Projekten: Musikvideos, Kampagnen für Brands, Events, Kurzfilme …<br/><br/>
        Egal, um welches Projekt es sich handelt: Ich will mit meiner Handschrift dafür sorgen, dass es nach euch aussieht und trotzdem auch nach mir.
        <div className="w-full h-px bg-[#333333] mt-4"></div>
      </>
    },
    {
      question: "und du machst?",
      answer: <>
        Ich begleite dich von der Idee bis zum fertigen Ergebnis.<br/>
        Creative Direction, Kamera, Schnitt, Effekte und Color Grading, alles aus einer Hand.
        <br/><br/>
        Meine Leistungen beinhalten:
        <br/><br/>
        <ul className="list-none pl-0 space-y-1">
            <li>- Foto- und Videokampagnen</li>
            <li>- Eventbegleitung & Aftermovies</li>
            <li>- Imagefilme & Social-Media-Content</li>
            <li>- Porträt-, Produkt- und Eventfotografie</li>
            <li>- Musikvideos</li>
            <li>- Kurzfilm- und Dokumentarprojekte</li>
        </ul>
        <br/>
        Mich interessieren starke Ideen, egal in welchem Format.<br/>
        Meistens fängt's mit einem kurzen Call zu deiner Idee an, danach kümmere ich mich um Konzept, Dreh und Schnitt.<br/>
        Budget, Equipment, Reisen – das hängt alles vom Projekt ab, also{' '}
        <a href="mailto:info@davidreumann.com" className="text-white underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity">erzähl mir einfach</a>,{' '}
        was du vorhast.
      </>
    },
    {
      label: "und wenn ich jetzt 'ne richtig coole Idee hab …",
      question: "und wenn ich jetzt 'ne richtig coole Idee hab und dafür richtig gute Videos und Fotos brauche und so viele Ideen im Kopf hab und das unbedingt umsetzen will, geht das dann überhaupt, also rein theoretisch, dass wir das zusammen machen und das alles cool wird, und kann ich dir dann einfach 'ne Mail schreiben?",
      answer: <>
        <a href="mailto:info@davidreumann.com" className="text-white underline underline-offset-4 decoration-1 hover:opacity-70 transition-opacity">ja.</a>
      </>
    }
  ];

  const qaData = lang === 'de' ? qaDataDe : qaDataEn;

  useEffect(() => {
    const GAP = 24;
    const place = () => {
      const box = qaBoxRef.current, content = qaContentRef.current, measure = qaMeasureRef.current;
      const loc = locationRef.current, vid = btsVideoRef.current;
      const sec = sectionRef.current;
      if (!box || !content || !measure || !loc || !vid || !sec) { if (sec) sec.style.paddingBottom = ''; return; }
      const tallest = Math.max(...Array.from(measure.children).map(c => (c as HTMLElement).offsetHeight));
      const extra = Math.max(0, tallest - content.offsetHeight);
      const maxBoxBottom = box.getBoundingClientRect().bottom + extra;
      const locRect = loc.getBoundingClientRect();
      let top = maxBoxBottom + GAP - locRect.top;
      // nicht weiter hoch als nötig: Unterkante bleibt mindestens auf Höhe der Mitte von „based in munich / happy to travel“
      top = Math.max(top, locRect.height / 2 - vid.offsetHeight);
      vid.style.top = `${Math.round(top)}px`;
      // horizontal: mittig zwischen rechter Textkante und rechter Bildschirmkante
      const vw = document.documentElement.clientWidth;
      const left = locRect.width + (vw - locRect.right) / 2 - vid.offsetWidth / 2;
      vid.style.left = `${Math.round(left)}px`;
      // Größe: Standard 1,7x (lg 289px / md 204px). Nur wenn das Video die Section sonst um mehr als
      // 120px verlängern würde (schmale Desktop-Fenster), wird es verkleinert (min. 150px).
      const curPad = parseFloat(sec.style.paddingBottom || '0') || 0;
      const naturalBottom = sec.getBoundingClientRect().bottom - curPad;
      const desiredW = window.innerWidth >= 1024 ? 289 : 204;
      const allowedH = naturalBottom - 40 - (locRect.top + top) + 120;
      const w = Math.round(Math.max(150, Math.min(desiredW, allowedH * 0.8)));
      vid.style.width = `${w}px`;
      const vidH = w * 1.25;
      const left2 = locRect.width + (vw - locRect.right) / 2 - w / 2;
      vid.style.left = `${Math.round(left2)}px`;
      // Section nach unten verlängern, falls das Video sonst abgeschnitten würde
      const vidBottom = locRect.top + top + vidH + 40;
      const need = Math.max(0, Math.round(vidBottom - naturalBottom));
      if (Math.abs(need - curPad) > 1) sec.style.paddingBottom = need ? `${need}px` : '';
    };
    const ro = new ResizeObserver(place);
    [qaBoxRef.current, qaContentRef.current, qaMeasureRef.current, locationRef.current, btsVideoRef.current].forEach(el => el && ro.observe(el));
    window.addEventListener('resize', place);
    const t = setTimeout(place, 150);
    return () => { ro.disconnect(); window.removeEventListener('resize', place); clearTimeout(t); };
  }, [isMobile, activeQA, lang]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);



  return (
    <section ref={sectionRef} id="info" className="w-full pattern-dark border-t border-[#333333] overflow-hidden flex flex-col relative items-center">
        <div className="lens-distortion-overlay"></div>
        
        {/* Info Header */}
        <div className="w-full text-center pt-8 pb-2 z-30 relative">
            <h2 className="font-heading text-5xl md:text-6xl text-gray-400 uppercase tracking-tight glitch-hover fragmented-headline-color">
                INF<sup className="text-2xl md:text-3xl text-gray-400">0</sup><span className="text-white">.</span>
            </h2>
        </div>

        <div className="w-full flex max-md:flex-col max-md:items-center max-md:gap-8 max-md:px-4 md:block items-center relative">
        {/* Q&A Section */}
        <div 
            className="w-full max-w-3xl md:max-w-none px-0 md:px-6 mb-4 max-md:mb-0 z-[60] animate-fadeIn max-md:mt-0 max-md:w-full md:absolute md:right-[10%] md:top-[10%] md:w-[40vw] lg:w-[35vw] group/qa md:-translate-y-[3%]"
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
            }}
        >
            <div ref={qaBoxRef} className="bg-[#222222]/80 backdrop-blur border border-[#333333] rounded-xl md:rounded-2xl p-3 sm:p-5 md:p-8 shadow-md font-sans text-left relative overflow-hidden md:overflow-visible h-fit">
                {/* Spotlight Effect Layer */}
                <div 
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover/qa:opacity-100 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)`
                    }}
                />
                
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4 relative z-10">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#333333] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 md:w-4 md:h-4 fill-[#D53454]">
                            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                        </svg>
                    </div>
                    <span className="text-[#D53454] text-xs md:text-sm tracking-wide">Q&A</span>
                </div>
                
                <div ref={qaContentRef} className="relative">
                <h4 className="text-white text-base md:text-2xl mb-2 md:mb-3 hover:underline cursor-pointer font-normal transition-all">
                    {qaData[activeQA].title ?? qaData[activeQA].question}
                </h4>
                
                <div className="min-h-[60px] md:min-h-[80px]">
                    <div className="text-white/70 text-xs sm:text-sm md:text-lg leading-relaxed animate-fadeIn">
                        {qaData[activeQA].answer}
                    </div>
                </div>

                {/* Unsichtbare Messkopie aller Antworten (nur Desktop) – für die Position des BTS-Loops */}
                <div ref={qaMeasureRef} aria-hidden="true" className="hidden md:block absolute inset-x-0 top-0 invisible pointer-events-none">
                    {qaData.map((item, idx) => (
                        <div key={idx}>
                            <h4 className="text-white text-base md:text-2xl mb-2 md:mb-3 font-normal">{item.title ?? item.question}</h4>
                            <div className="min-h-[60px] md:min-h-[80px]">
                                <div className="text-white/70 text-xs sm:text-sm md:text-lg leading-relaxed">{item.answer}</div>
                            </div>
                        </div>
                    ))}
                </div>
                </div>

                <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-[#333333] flex flex-col gap-4 relative">
                    <div className="flex justify-end items-center text-[10px] md:text-xs text-white/50">
                        <div 
                            className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors group px-1 md:px-2 py-1"
                            onClick={() => setShowQAList(!showQAList)}
                        >
                            <span className={`font-light text-xs md:text-base uppercase tracking-wider ${showQAList ? 'text-white' : 'text-white/50'}`}>People also ask</span>
                            <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 md:w-4 md:h-4 fill-current transition-transform duration-300 ${showQAList ? 'rotate-180' : ''}`}>
                                <path d="M7 10l5 5 5-5z"/>
                            </svg>
                        </div>
                    </div>

                    {/* Expandable Question List */}
                    {showQAList && (
                        <div className="flex flex-col gap-2 animate-slideDown md:absolute md:top-full md:left-0 md:w-full md:bg-[#1A1A1A] md:border md:border-[#333333] md:rounded-b-lg md:p-4 md:shadow-md md:z-50 bg-[#1A1A1A] p-2 rounded-lg border border-[#333333]">
                            {qaData.map((item, idx) => (
                                <div 
                                    key={idx}
                                    onClick={() => {
                                        setActiveQA(idx);
                                        setShowQAList(false);
                                    }}
                                    className={`p-2 md:p-3 rounded-lg cursor-pointer transition-all border ${idx === activeQA ? 'bg-[#333333] border-white text-white' : 'bg-transparent border-[#333333] text-white/50 hover:bg-[#333333]'}`}
                                >
                                    <p className="text-xs md:text-base text-left">{item.label ?? item.question}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>

        {/* Portrait Container */}
        <div className="w-full max-w-6xl relative flex flex-col px-4 md:px-6 max-md:gap-2 max-md:mt-0 max-md:w-full md:mt-24 md:items-start md:ml-[10%] items-center">
            
            {/* Portrait Image */}
            <div ref={portraitRef} className="relative w-[75%] sm:w-[55%] max-md:w-[90%] sm:max-md:w-[66%] max-w-sm max-md:max-w-[460px] md:max-w-none md:w-[39%] lg:w-[32.5vw] shrink-0 mx-auto md:mx-0">

                {/* Zwei Dateien: Papierrahmen hinten, Foto davor (Position in % aus dem alten Komplettbild portrait-web.jpg gemessen) */}
                <div className="relative w-full aspect-[2384/2989]">
                    <img
                        src={ASSETS.portraitPaper}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <img
                        src={ASSETS.portraitPhoto}
                        alt="David Reumann"
                        className="absolute left-[2.85%] top-[1.64%] w-[93.96%] h-[92.34%] object-cover"
                    />
                </div>

                {/* Software Skills */}
                <div className="w-full flex justify-center md:justify-start max-md:justify-between max-md:items-center max-md:px-[4%] mt-6 max-md:mt-5 md:mt-8">
                    <img 
                        src={ASSETS.softwareSkills} 
                        alt="Software Skills" 
                        className="w-[75%] max-md:w-[48%] max-w-[150px] md:max-w-[225px] h-auto object-contain opacity-90 transition-all duration-300 origin-center mx-auto md:mx-0 max-md:mx-0"
                    />
                    {/* BTS-Loop (nur Mobile, rechts neben Software Skills) */}
                    {isMobile && <video
                        src={INFO_BTS_VIDEO}
                        autoPlay muted loop playsInline
                        aria-hidden="true"
                        className={`md:hidden w-[30vw] max-w-[140px] ${INFO_BTS_CLASS}`}
                    />}
                </div>
            </div>
        </div>

        </div>

        {/* Centered Info Text */}
        <div className="w-full flex flex-col items-center text-center px-6 pb-4 z-20 mt-16 max-md:mt-8 md:mt-0 relative">
            
            {/* Location & Availability */}
            <div ref={locationRef} className="relative mb-8 max-md:mb-0 md:mb-10 flex flex-col items-center gap-2">
                {/* BTS-Loop (nur Desktop, rechts neben based in munich / happy to travel) */}
                {!isMobile && <video
                    ref={btsVideoRef}
                    src={INFO_BTS_VIDEO}
                    autoPlay muted loop playsInline
                    aria-hidden="true"
                    className={`hidden md:block absolute left-full top-0 w-[204px] lg:w-[289px] ${INFO_BTS_CLASS}`}
                />}
                <p className="font-special font-light text-white/60 text-xl md:text-2xl uppercase tracking-[0.2em] md:tracking-[0.25em] fragmented-headline">
                    BASED IN MUNICH
                </p>
                <p className="font-special font-light text-white/60 text-xl md:text-2xl uppercase tracking-[0.2em] md:tracking-[0.25em] fragmented-headline">
                    HAPPY TO TRAVEL
                </p>
            </div>

            {/* Let's get in contact */}
            <div className="mb-12 flex flex-col items-center translate-y-[6vh] max-md:translate-y-[5vh]">
                <p className="font-special font-light text-[#D53454] text-base md:text-xl lowercase tracking-wide opacity-90">
                    still here?
                </p>
                <a href="mailto:info@davidreumann.com" className="font-special font-bold text-[#D53454] text-xl md:text-3xl lowercase tracking-wide opacity-100 mt-2 hover:opacity-80 transition-opacity">
                    let's create <span className="underline decoration-2 underline-offset-4">art</span>!
                </a>
            </div>

            {/* Icons */}
            <div className="flex justify-center gap-6 md:gap-8 w-full mb-8 mt-12 max-md:mt-10 md:mt-20">
                <a href="mailto:info@davidreumann.com" aria-label="Email" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-white/30 rounded-[50%] hover:scale-[1.05] hover:border-white transition-all duration-300 text-white bg-transparent">
                    <MailIcon />
                </a>
                <a href="https://www.instagram.com/reumannn/" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-white/30 rounded-[50%] hover:scale-[1.05] hover:border-white transition-all duration-300 text-white bg-transparent">
                    <InstaIcon />
                </a>
                <a href="https://www.linkedin.com/in/david-reumann-16a55436a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-white/30 rounded-[50%] hover:scale-[1.05] hover:border-white transition-all duration-300 text-white bg-transparent">
                    <LinkedinIcon />
                </a>
            </div>
            
            {/* Email Text */}
            <a href="mailto:info@davidreumann.com" className="font-special font-light text-xl md:text-3xl text-white hover:opacity-60 transition-opacity lowercase bg-transparent px-2">
                info@davidreumann.com
            </a>

        </div>
    </section>
  );
};

export default Info;