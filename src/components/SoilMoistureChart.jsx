import React from 'react';

const SoilMoistureChart = () => {
  return (
    <div className="glass-panel rounded-2xl p-5 flex-1 min-h-[250px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-deep-olive uppercase tracking-wider">Soil Moisture</h3>
        <span className="text-xs font-bold bg-lime-green px-2 py-0.5 rounded text-deep-olive">Live</span>
      </div>
      <div className="flex-1 w-full bg-white/50 rounded-xl border border-white/60 p-4 relative flex items-end justify-between gap-1 overflow-hidden">
        <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
          <div className="w-full h-px bg-gray-400"></div>
          <div className="w-full h-px bg-gray-400"></div>
          <div className="w-full h-px bg-gray-400"></div>
          <div className="w-full h-px bg-gray-400"></div>
        </div>
        <div className="chart-bar w-full h-[40%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[45%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[35%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[50%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[60%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[65%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[55%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[45%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[40%] rounded-t-sm"></div>
        <div className="chart-bar w-full h-[30%] rounded-t-sm"></div>
      </div>
      <div className="flex justify-between text-[10px] text-gray-500 mt-2 px-1">
        <span>00:00</span>
        <span>12:00</span>
        <span>24:00</span>
      </div>
    </div>
  );
};

export default SoilMoistureChart;
