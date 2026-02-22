import { motion } from 'framer-motion';
import { Info, CheckCircle, AlertTriangle, Wind, Droplets, Leaf } from 'lucide-react';

const DetailedAnalysisSidebar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-panel rounded-3xl p-6 flex flex-col gap-6"
    >
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h2 className="text-xl font-bold text-deep-olive">Detailed Analysis Results</h2>
        <button className="text-gray-400 hover:text-deep-olive transition-colors">
          <Info size={20} />
        </button>
      </div>

      {/* Identification Section */}
      <div className="flex items-start gap-4">
        <div className="bg-lime-100 p-3 rounded-xl">
            <Leaf className="text-deep-olive" size={24} />
        </div>
        <div>
            <h3 className="text-lg font-bold text-deep-olive leading-tight">Wheat Leaf Rust</h3>
            <p className="text-xs text-gray-500 italic">Puccinia triticina</p>
        </div>
      </div>

      {/* Confidence Score */}
      <div className="bg-white/50 rounded-xl p-4 border border-white/60 flex items-center justify-between shadow-sm">
        <span className="text-sm font-semibold text-gray-600">Confidence Score</span>
        <div className="flex items-center gap-2">
            <CheckCircle className="text-lime-green fill-current" size={20} />
            <span className="text-2xl font-bold text-deep-olive">94%</span>
        </div>
      </div>

      {/* Severity Level */}
      <div>
        <div className="flex items-center justify-between mb-2">
             <span className="text-sm font-semibold text-gray-600">Severity Level</span>
             <span className="flex items-center gap-1 text-alert-red font-bold text-sm bg-red-100 px-2 py-0.5 rounded-full">
                <AlertTriangle size={12} />
                High
             </span>
        </div>
        {/* Bar Chart Visualization */}
        <div className="flex gap-1 h-2 mb-1">
            <div className="flex-1 bg-lime-green/30 rounded-full"></div>
            <div className="flex-1 bg-orange-400/30 rounded-full"></div>
            <div className="flex-1 bg-alert-red rounded-full shadow-[0_0_8px_rgba(185,28,28,0.4)]"></div>
        </div>
        <div className="flex justify-between text-[10px] text-gray-400 font-medium px-1">
            <span>Low</span>
            <span>Medium</span>
            <span className="text-alert-red">High</span>
        </div>
      </div>

      {/* Recommended Actions */}
      <div>
        <h4 className="text-sm font-bold text-deep-olive mb-3 uppercase tracking-wider">Recommended Actions</h4>
        <div className="space-y-3">
             <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl border border-white/50 hover:bg-white/80 transition-colors cursor-pointer group">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600 group-hover:scale-110 transition-transform">
                    <Droplets size={18} />
                </div>
                <div>
                    <span className="text-xs font-bold text-deep-olive block">Apply Fungicide</span>
                    <span className="text-[10px] text-gray-500">Triazole-based compounds</span>
                </div>
                <div className="ml-auto bg-deep-olive text-cream text-[10px] font-bold px-2 py-1 rounded">
                    Urgent
                </div>
             </div>

             <div className="flex items-center gap-3 bg-white/60 p-3 rounded-xl border border-white/50 hover:bg-white/80 transition-colors cursor-pointer group">
                <div className="bg-gray-100 p-2 rounded-lg text-gray-600 group-hover:scale-110 transition-transform">
                    <Wind size={18} />
                </div>
                <div>
                    <span className="text-xs font-bold text-deep-olive block">Monitor Spores</span>
                    <span className="text-[10px] text-gray-500">Check wind direction daily</span>
                </div>
             </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailedAnalysisSidebar;
