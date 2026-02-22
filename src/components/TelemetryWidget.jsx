import React from 'react';

const TelemetryWidget = () => {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-deep-olive uppercase tracking-wider mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-lg">partly_cloudy_day</span> Live Telemetry
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/50 p-3 rounded-xl border border-white/60 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Temp</span>
          <span className="text-2xl font-bold text-deep-olive">24°C</span>
        </div>
        <div className="bg-white/50 p-3 rounded-xl border border-white/60 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Humidity</span>
          <span className="text-2xl font-bold text-deep-olive">68%</span>
        </div>
        <div className="col-span-2 bg-white/50 p-3 rounded-xl border border-white/60 flex justify-between items-center px-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Wind Speed</span>
            <span className="text-lg font-bold text-deep-olive">12 km/h NE</span>
          </div>
          <span className="material-symbols-outlined text-deep-olive">air</span>
        </div>
      </div>
    </div>
  );
};

export default TelemetryWidget;
