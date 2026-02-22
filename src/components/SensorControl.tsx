import { motion } from 'framer-motion';

const SensorControl = () => {
  return (
    <div className="bg-cream rounded-3xl p-8 shadow-xl border border-gray-200 flex flex-col items-center justify-center text-center relative overflow-hidden group">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <h2 className="text-2xl font-bold text-deep-olive mb-2 relative z-10">Neural Pathology Sensor</h2>
      <p className="text-gray-500 text-sm mb-8 max-w-md relative z-10">Initialize vision system to scan crop samples. Ensure adequate lighting for 99% accuracy.</p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="btn-primary w-24 h-24 rounded-full flex items-center justify-center sensor-glow mb-6 relative z-10 transition-transform duration-300"
      >
        <span className="material-symbols-outlined text-4xl text-deep-olive">lens_blur</span>
      </motion.button>

      <span className="text-xs font-bold uppercase tracking-widest text-deep-olive relative z-10">Initialize Sensor</span>
    </div>
  );
};

export default SensorControl;
