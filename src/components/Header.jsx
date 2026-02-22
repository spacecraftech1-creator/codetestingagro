import React from 'react';

const Header = () => {
  return (
    <header className="h-16 bg-deep-olive border-b border-[#6E803F] flex items-center justify-between px-6 shadow-md z-20">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-lime-green text-3xl">psychiatry</span>
        <h1 className="text-cream text-xl font-bold tracking-wide">AgroCare AI</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-[#4A5925] px-3 py-1.5 rounded-full border border-[#6E803F]">
          <span className="w-2 h-2 rounded-full bg-lime-green animate-pulse"></span>
          <span className="text-cream text-xs font-medium">System Online</span>
        </div>
        <button className="text-cream hover:text-lime-green transition-colors">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-deep-olive font-bold text-sm">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;
