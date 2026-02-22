import React from 'react';

const FloatingActionButton = () => {
  return (
    <button className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-lime-green text-deep-olive shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-200 z-50 border-4 border-cream">
      <span className="material-symbols-outlined text-3xl">smart_toy</span>
    </button>
  );
};

export default FloatingActionButton;
