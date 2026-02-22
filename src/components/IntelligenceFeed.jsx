import React from 'react';

const IntelligenceFeed = () => {
  return (
    <div className="glass-panel rounded-2xl p-5 flex-1 flex flex-col overflow-hidden">
      <h3 className="text-sm font-semibold text-deep-olive uppercase tracking-wider mb-4 border-b border-gray-300 pb-2">Intelligence Feed</h3>
      <div className="overflow-y-auto pr-1 space-y-3 custom-scrollbar">
        <div className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-lime-green bg-deep-olive px-1.5 py-0.5 rounded">ACADEMIC</span>
            <span className="text-[10px] text-gray-400">2h ago</span>
          </div>
          <h4 className="font-bold text-sm text-gray-800 leading-tight mb-1 group-hover:text-deep-olive">Resistance Management in P. infestans</h4>
          <p className="text-xs text-gray-500 line-clamp-2">Recent studies from Cornell University suggest rotating phenylamide fungicides reduces resistant strain development by 40%.</p>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-deep-olive bg-gray-200 px-1.5 py-0.5 rounded">REPORT</span>
            <span className="text-[10px] text-gray-400">5h ago</span>
          </div>
          <h4 className="font-bold text-sm text-gray-800 leading-tight mb-1 group-hover:text-deep-olive">Regional Outbreak Vector</h4>
          <p className="text-xs text-gray-500 line-clamp-2">Wind patterns indicate spore drift from the southern valley. Preventive spraying recommended for adjacent plots.</p>
        </div>
        <div className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold text-lime-green bg-deep-olive px-1.5 py-0.5 rounded">ACADEMIC</span>
            <span className="text-[10px] text-gray-400">1d ago</span>
          </div>
          <h4 className="font-bold text-sm text-gray-800 leading-tight mb-1 group-hover:text-deep-olive">Optimizing Metalaxyl Application</h4>
          <p className="text-xs text-gray-500 line-clamp-2">Application timing relative to leaf wetness duration significantly impacts efficacy.</p>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceFeed;
