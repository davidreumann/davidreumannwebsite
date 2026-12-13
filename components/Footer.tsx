import React from 'react';

interface FooterProps {
  onImpressumClick?: () => void;
  onDatenschutzClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onImpressumClick, onDatenschutzClick }) => {
  return (
    <footer className="w-full flex justify-end items-center py-2 px-4 md:px-8 border-t border-[#333333] bg-[#1A1A1A] text-gray-400 font-special font-light text-xs md:text-sm relative z-[100]">
      <div className="flex items-center gap-4">
        <button 
          onClick={onImpressumClick} 
          className="hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0 font-inherit lowercase tracking-wide"
        >
          impressum
        </button>
        <button 
          onClick={onDatenschutzClick} 
          className="hover:text-white transition-colors bg-transparent border-none cursor-pointer p-0 font-inherit lowercase tracking-wide"
        >
          datenschutzerklärung
        </button>
      </div>
    </footer>
  );
};

export default Footer;