import { motion } from 'framer-motion';
import { ZoomIn, Move, Eye, ChevronRight, AlertTriangle } from 'lucide-react';

const ImageAnalysisView = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-3xl p-6 h-full flex flex-col relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-deep-olive flex items-center gap-3">
          <span className="material-symbols-outlined text-lime-green text-3xl">image_search</span>
          Uploaded Image Analysis
        </h2>
        <div className="flex gap-2">
            <button className="bg-white/50 hover:bg-white/80 p-2 rounded-lg transition-colors text-deep-olive border border-white/60 shadow-sm" title="Zoom In">
                <ZoomIn size={20} />
            </button>
            <button className="bg-white/50 hover:bg-white/80 p-2 rounded-lg transition-colors text-deep-olive border border-white/60 shadow-sm" title="Pan">
                <Move size={20} />
            </button>
            <button className="bg-deep-olive text-cream px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[#4A5925] transition-colors shadow-md">
                <Eye size={16} />
                View Original
            </button>
        </div>
      </div>

      {/* Main Image Container */}
      <div className="flex-1 bg-gray-900 rounded-2xl relative overflow-hidden group shadow-inner border border-gray-800 mb-6">
        <img
            src="https://images.unsplash.com/photo-1591026879893-605286595c26?q=80&w=2835&auto=format&fit=crop"
            alt="Analyzed Crop Sample"
            className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay Grid/Scan Effect */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-lime-green/50 shadow-[0_0_15px_rgba(217,233,39,0.8)] animate-[scan_3s_ease-in-out_infinite]"></div>

        {/* Bounding Box 1: Leaf Rust */}
        <div className="absolute top-[20%] left-[30%] w-[25%] h-[30%] border-2 border-orange-500 bg-orange-500/10 rounded-lg backdrop-blur-[1px] shadow-[0_0_10px_rgba(249,115,22,0.3)]">
            <div className="absolute -top-3 left-0 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                <AlertTriangle size={10} />
                Leaf Rust 94%
            </div>
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white rounded-full"></div>
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full"></div>
        </div>

        {/* Bounding Box 2: Aphid Cluster */}
        <div className="absolute bottom-[25%] right-[20%] w-[18%] h-[20%] border-2 border-alert-red bg-alert-red/10 rounded-lg backdrop-blur-[1px] shadow-[0_0_10px_rgba(185,28,28,0.3)]">
             <div className="absolute -top-3 right-0 bg-alert-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                Aphid Cluster 88%
            </div>
             <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white rounded-full"></div>
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-white/40 rounded-xl p-4 border border-white/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-3">
             <h3 className="text-sm font-bold text-deep-olive uppercase tracking-wider">Analysis Timeline</h3>
             <span className="text-xs text-gray-500 font-medium">Auto-scan interval: 7 days</span>
        </div>

        <div className="flex items-center gap-4 relative">
             {/* Timeline Line */}
             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -z-10"></div>

            {/* Item 1 */}
            <div className="flex flex-col items-center gap-2 group cursor-pointer">
                 <div className="w-3 h-3 rounded-full bg-gray-400 border-2 border-white shadow-sm group-hover:bg-deep-olive transition-colors"></div>
                 <div className="bg-white/60 p-2 rounded-lg border border-white/50 w-32 group-hover:scale-105 transition-transform">
                    <img src="https://images.unsplash.com/photo-1620882064104-18a0a034226f?w=400&auto=format&fit=crop&q=60" className="w-full h-16 object-cover rounded-md mb-1 opacity-60 grayscale" alt="History 1" />
                    <span className="text-[10px] font-bold text-gray-500 block">Jun 15</span>
                    <span className="text-[9px] text-lime-600 font-medium bg-lime-100 px-1 rounded inline-block">Low Severity</span>
                 </div>
            </div>

            {/* Item 2 */}
             <div className="flex flex-col items-center gap-2 group cursor-pointer">
                 <div className="w-3 h-3 rounded-full bg-gray-400 border-2 border-white shadow-sm group-hover:bg-deep-olive transition-colors"></div>
                 <div className="bg-white/60 p-2 rounded-lg border border-white/50 w-32 group-hover:scale-105 transition-transform">
                    <img src="https://images.unsplash.com/photo-1599525281691-10c06a441315?w=400&auto=format&fit=crop&q=60" className="w-full h-16 object-cover rounded-md mb-1 opacity-70 grayscale" alt="History 2" />
                    <span className="text-[10px] font-bold text-gray-500 block">Jun 22</span>
                    <span className="text-[9px] text-orange-600 font-medium bg-orange-100 px-1 rounded inline-block">Medium Severity</span>
                 </div>
            </div>

            {/* Item 3 (Current) */}
             <div className="flex flex-col items-center gap-2 flex-1 cursor-pointer">
                 <div className="w-4 h-4 rounded-full bg-alert-red border-2 border-white shadow-[0_0_0_4px_rgba(185,28,28,0.2)] animate-pulse"></div>
                 <div className="bg-white p-3 rounded-xl border-2 border-alert-red/20 w-full shadow-lg flex items-center gap-3">
                    <img src="https://images.unsplash.com/photo-1591026879893-605286595c26?w=400&auto=format&fit=crop&q=60" className="w-20 h-16 object-cover rounded-lg shadow-sm" alt="Current Scan" />
                    <div>
                        <div className="flex items-center justify-between w-full mb-1">
                             <span className="text-xs font-bold text-deep-olive">Jun 29 - Current Scan</span>
                             <span className="bg-alert-red text-white text-[9px] font-bold px-1.5 py-0.5 rounded">High Severity</span>
                        </div>
                        <p className="text-[10px] text-gray-600 leading-tight">
                            Progress: Severity has increased significantly since the last scan. Pathogen spread detected in upper canopy.
                        </p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400 ml-auto" />
                 </div>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ImageAnalysisView;
