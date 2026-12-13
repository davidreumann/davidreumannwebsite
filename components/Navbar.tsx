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
    <nav className="w-full flex justify-between items-center py-2 px-4 md:px-8 border-b border-[#333333] bg-[#1A1A1A] sticky top-0 z-[100] shadow-sm">
      <button 
        onClick={onHomeClick}
        className="hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer flex items-center"
      >
        <img 
            src={ASSETS.mainLogo} 
            alt="David Reumann" 
            className="h-3 md:h-4 w-auto object-contain opacity-90"
        />
      </button>
      <div className="flex items-center gap-3 md:gap-8 font-special text-xs md:text-sm lowercase font-light whitespace-nowrap">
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