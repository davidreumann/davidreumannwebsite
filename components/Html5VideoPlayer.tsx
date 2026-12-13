import React, { useRef, useState, useEffect, useImperativeHandle, forwardRef } from 'react';

export interface VideoPlayerHandle {
  pause: () => void;
  play: () => void;
}

interface Html5VideoPlayerProps {
  src: string;
  title?: string;
  poster?: string;
  isActive: boolean;
  onPlay: () => void;
  /** Optionaler Text im Liquid-Glass-Button statt nur Play-Icon, z. B. "Trailer" */
  label?: string;
  /** mobil randlos (keine Rundung/Seitenrahmen), wenn das Video bis an den Bildschirmrand geht */
  flushMobile?: boolean;
}

export const Html5VideoPlayer = forwardRef<VideoPlayerHandle, Html5VideoPlayerProps>(
  ({ src, title, poster, isActive, onPlay, label, flushMobile }, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useImperativeHandle(ref, () => ({
      pause: () => {
        if (videoRef.current) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      play: () => {
        if (videoRef.current) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch(err => console.log("Autoplay error:", err));
        }
      }
    }));

    // Pause when no longer active
    useEffect(() => {
      if (!isActive && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }, [isActive]);

    const togglePlay = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!videoRef.current) return;
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        onPlay();
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(err => console.log("Autoplay error:", err));
      }
    };

    return (
      <div 
        className={`w-full h-full relative bg-black rounded-xl overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] border border-[#333333] group cursor-pointer flex items-center justify-center ${flushMobile ? 'max-md:rounded-none max-md:border-x-0' : ''}`}
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls={isPlaying}
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />

        {/* Mini play button visible only when NOT playing */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity">
            {label ? (
              <div className="h-16 md:h-20 px-7 md:px-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center gap-3 text-white border border-white/30 shadow-2xl hover:scale-110 transition-transform">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <span className="font-heading uppercase text-3xl md:text-4xl leading-none tracking-tight pt-[0.08em]">{label}</span>
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-2xl hover:scale-110 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

Html5VideoPlayer.displayName = 'Html5VideoPlayer';
