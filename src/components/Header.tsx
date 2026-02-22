
const Header = () => {
  return (
    <header className="h-16 bg-deep-olive border-b border-[#6E803F] flex items-center justify-between px-4 lg:px-6 shadow-md z-20">
      <div className="flex items-center gap-2 lg:gap-3">
        <span className="material-symbols-outlined text-lime-green text-2xl lg:text-3xl">psychiatry</span>
        <h1 className="text-cream text-lg lg:text-xl font-bold tracking-wide">AgroCare AI</h1>
      </div>
      <div className="flex items-center gap-3 lg:gap-4">
        <div className="flex items-center gap-2 bg-[#4A5925] px-2 py-1 lg:px-3 lg:py-1.5 rounded-full border border-[#6E803F]">
          <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-lime-green animate-pulse"></span>
          <span className="text-cream text-[10px] lg:text-xs font-medium">System Online</span>
        </div>
        <button className="text-cream hover:text-lime-green transition-colors">
          <span className="material-symbols-outlined text-xl lg:text-2xl">settings</span>
        </button>
        <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-cream flex items-center justify-center text-deep-olive font-bold text-xs lg:text-sm">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;
