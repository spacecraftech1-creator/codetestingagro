import { motion } from 'framer-motion';

const IntelligenceFeed = () => {
  const items = [
    {
      type: "ACADEMIC",
      time: "2h ago",
      title: "Resistance Management in P. infestans",
      desc: "Recent studies from Cornell University suggest rotating phenylamide fungicides reduces resistant strain development by 40%."
    },
    {
        type: "REPORT",
        time: "5h ago",
        title: "Regional Outbreak Vector",
        desc: "Wind patterns indicate spore drift from the southern valley. Preventive spraying recommended for adjacent plots."
    },
    {
        type: "ACADEMIC",
        time: "1d ago",
        title: "Optimizing Metalaxyl Application",
        desc: "Application timing relative to leaf wetness duration significantly impacts efficacy."
    }
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 flex-1 flex flex-col overflow-hidden">
      <h3 className="text-sm font-semibold text-deep-olive uppercase tracking-wider mb-4 border-b border-gray-300 pb-2">Intelligence Feed</h3>
      <div className="overflow-y-auto pr-1 space-y-3 custom-scrollbar">
        {items.map((item, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${item.type === 'ACADEMIC' ? 'text-lime-green bg-deep-olive' : 'text-deep-olive bg-gray-200'}`}>{item.type}</span>
                <span className="text-[10px] text-gray-400">{item.time}</span>
              </div>
              <h4 className="font-bold text-sm text-gray-800 leading-tight mb-1 group-hover:text-deep-olive">{item.title}</h4>
              <p className="text-xs text-gray-500 line-clamp-2">{item.desc}</p>
            </motion.div>
        ))}
      </div>
    </div>
  );
};

export default IntelligenceFeed;
