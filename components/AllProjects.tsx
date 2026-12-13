import React, { useEffect } from 'react';
import { PROJECTS } from '../utils/constants';
import { useLang } from '../utils/i18n';

interface AllProjectsProps {
  onBack: () => void;
  onSelectProject: (project: typeof PROJECTS[0]) => void;
}

const AllProjects: React.FC<AllProjectsProps> = ({ onBack, onSelectProject }) => {
  const { localizeProject } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pattern-dark pt-24 pb-12 px-4 md:px-8 animate-fadeIn">
      {/* Header */}
      <div className="relative mb-12 flex items-center justify-between border-b border-[#333333] pb-4">
        <h2 className="font-heading text-5xl md:text-6xl text-gray-400 tracking-tight uppercase glitch-hover fragmented-headline">
            SELECTED W<sup className="text-2xl md:text-3xl text-gray-400">0</sup>RK<span className="text-white">.</span>
        </h2>
        <button 
            onClick={onBack}
            className="font-heading text-xl md:text-3xl text-white hover:text-gray-400 uppercase"
        >
            CLOSE X
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {PROJECTS.map((project) => (
            <div 
                key={project.id} 
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer flex flex-col"
            >
                {/* Thumbnail */}
                <div className="w-full aspect-video bg-[#1A1A1A] rounded-lg mb-4 overflow-hidden relative z-0 shadow-[0_20px_60px_rgba(0,0,0,1)] border border-[#333333] transition-all duration-300 group-hover:border-white group-hover:scale-[1.02]">
                    {project.thumbnail ? (
                        <img 
                            src={project.thumbnail} 
                            alt={project.title} 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                if (target.src.includes('maxresdefault')) {
                                    target.src = target.src.replace('maxresdefault', 'hqdefault');
                                    // If we fallback to hqdefault (which has bars), scale it up
                                    target.style.transform = 'scale(1.35)';
                                }
                            }}
                        />
                    ) : project.images && project.images.length > 0 ? (
                        <img 
                            src={project.images[0]} 
                            alt={project.title} 
                            className="w-full h-full object-cover"
                        />
                    ) : (project as any).youtubeId ? (
                        <img 
                            src={`https://img.youtube.com/vi/${(project as any).youtubeId}/maxresdefault.jpg`} 
                            alt={project.title} 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                if (target.src.includes('maxresdefault')) {
                                    target.src = target.src.replace('maxresdefault', 'hqdefault');
                                }
                            }}
                        />
                    ) : (
                        <div className="w-full h-full bg-[#222222] flex items-center justify-center">
                            <span className="text-white/30 font-special font-light text-xl">Coming Soon</span>
                        </div>
                    )}
                    {/* Play Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 ml-1 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </div>
                </div>

                {/* Metadata */}
                <div className="flex flex-col items-start border-t border-[#333333] pt-2 relative z-10">
                    <div className="flex justify-between w-full items-baseline">
                        <h3 className="font-special font-light text-xl md:text-2xl text-white uppercase group-hover:opacity-70 transition-opacity">
                            {project.title}
                        </h3>
                        <span className="font-special font-light text-white/70 lowercase text-sm md:text-base">{localizeProject(project).subtitle}</span>
                    </div>
                    {project.artist && <span className="font-special font-light text-white/40 lowercase text-sm md:text-base">{project.artist}</span>}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AllProjects;