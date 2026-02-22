import { motion } from 'framer-motion';
import { History, Calendar, ArrowUpRight } from 'lucide-react';

const HistoricalComparison = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-panel rounded-3xl p-6 mt-6 relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-deep-olive flex items-center gap-2">
            <History size={18} />
            Historical Comparison
        </h3>
        <span className="text-[10px] text-gray-500 font-medium bg-white/50 px-2 py-1 rounded-full border border-white/60">
            Field A, Block 3
        </span>
      </div>

      <div className="space-y-4">
        {/* Comparison Item 1 */}
        <div className="flex items-center gap-3 bg-white/40 p-3 rounded-xl border border-white/30 hover:bg-white/60 transition-colors group cursor-pointer">
            <div className="w-12 h-12 bg-gray-300 rounded-lg overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1620882064104-18a0a034226f?w=400&auto=format&fit=crop&q=60" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all" alt="Past 1" />
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-gray-700">June 15, 2023</span>
                    <span className="text-[9px] text-lime-600 bg-lime-100 px-1.5 rounded">Low Risk</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-lime-500 h-full w-[20%]"></div>
                </div>
            </div>
            <ArrowUpRight size={14} className="text-gray-400 group-hover:text-deep-olive" />
        </div>

        {/* Comparison Item 2 */}
        <div className="flex items-center gap-3 bg-white/40 p-3 rounded-xl border border-white/30 hover:bg-white/60 transition-colors group cursor-pointer">
            <div className="w-12 h-12 bg-gray-300 rounded-lg overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1599525281691-10c06a441315?w=400&auto=format&fit=crop&q=60" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all" alt="Past 2" />
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                     <span className="text-xs font-bold text-gray-700">June 22, 2023</span>
                     <span className="text-[9px] text-orange-600 bg-orange-100 px-1.5 rounded">Medium Risk</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-orange-400 h-full w-[45%]"></div>
                </div>
            </div>
            <ArrowUpRight size={14} className="text-gray-400 group-hover:text-deep-olive" />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-200/50 flex justify-center">
        <button className="text-xs font-bold text-deep-olive hover:text-lime-green transition-colors flex items-center gap-1">
            <Calendar size={12} />
            View Full History
        </button>
      </div>

    </motion.div>
  );
};

export default HistoricalComparison;
