import React from 'react';
import { ASSETS } from '../utils/constants';
import { LanguageSwitch } from '../utils/i18n';

interface NavbarProps {
  onHomeClick: () => void;
  onProjectsClick: () => void;
  onInfoClick: () => void;
  activeSection: 'home' | 'projects' | 'info';
}

const Navbar: React.FC<NavbarProps> = ({ onHomeClick, onProjectsClick, onInfoClick, activeSection }) => {
  return (
    <nav className="w-full flex justify-between items-center gap-3 py-2 px-4 md:px-8 border-b border-[#333333] bg-[#1A1A1A] sticky top-0 z-[100] shadow-sm">
      <div className="flex items-center gap-2 md:gap-5">
        <button 
          onClick={onHomeClick}
          className="hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer flex items-center"
        >
          <img 
              src={ASSETS.mainLogo} 
              alt="David Reumann" 
              className="h-[10px] min-[375px]:h-[11px] md:h-4 w-auto object-contain opacity-90"
          />
        </button>
        {/* Kontakt: rechts neben dem Namen – Desktop als Text, mobil als Mail-Symbol */}
        <a
          href="mailto:info@davidreumann.com"
          aria-label="Contact – info@davidreumann.com"
          className="font-special text-xs md:text-sm lowercase font-light tracking-wide text-gray-400 hover:text-white transition-colors flex items-center md:border-l md:border-[#333333] md:pl-5"
        >
          <svg className="md:hidden" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
          <span className="hidden md:inline">contact</span>
        </a>
      </div>
      <div className="flex items-center gap-2 min-[400px]:gap-3 md:gap-8 font-special text-xs md:text-sm lowercase font-light whitespace-nowrap">
        <button 
            onClick={onHomeClick} 
            className={`${activeSection === 'home' ? 'text-white font-normal' : 'text-gray-400'} hover:text-white transition-colors bg-transparent border-none cursor-pointer tracking-wide`}
        >
            start
        </button>
        <button 
            onClick={onProjectsClick} 
            className={`${activeSection === 'projects' ? 'text-white font-normal' : 'text-gray-400'} hover:text-white transition-colors bg-transparent border-none cursor-pointer tracking-wide`}
        >
            selected work
        </button>
        <button 
            onClick={onInfoClick} 
            className={`${activeSection === 'info' ? 'text-white font-normal' : 'text-gray-400'} hover:text-white transition-colors bg-transparent border-none cursor-pointer tracking-wide`}
        >
            info
        </button>
        <LanguageSwitch />
      </div>
    </nav>
  );
};

export default Navbar;