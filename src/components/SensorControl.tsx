import { useState } from 'react';
import { motion } from 'framer-motion';

const SensorControl = () => {
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 2500);
  };

  return (
    <div className="bg-cream rounded-3xl p-8 shadow-xl border border-gray-200 flex flex-col items-center justify-center text-center relative overflow-hidden group">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <h2 className="text-2xl font-bold text-deep-olive mb-2 relative z-10">Neural Pathology Sensor</h2>
      <p className="text-gray-500 text-sm mb-8 max-w-md relative z-10">
        {isScanning ? "Scanning crop sample... Analyzing cellular markers." : "Initialize vision system to scan crop samples. Ensure adequate lighting for 99% accuracy."}
      </p>

      <motion.button
        whileHover={{ scale: isScanning ? 1 : 1.05 }}
        whileTap={{ scale: isScanning ? 1 : 0.95 }}
        onClick={handleScan}
        disabled={isScanning}
        className={`btn-primary w-24 h-24 rounded-full flex items-center justify-center sensor-glow mb-6 relative z-10 transition-transform duration-300 ${isScanning ? 'animate-pulse opacity-80 cursor-not-allowed' : ''}`}
      >
        <span className={`material-symbols-outlined text-4xl text-deep-olive ${isScanning ? 'animate-spin' : ''}`}>
          {isScanning ? 'sync' : 'lens_blur'}
        </span>
      </motion.button>

      <span className="text-xs font-bold uppercase tracking-widest text-deep-olive relative z-10">
        {isScanning ? 'Scanning in progress...' : 'Initialize Sensor'}
      </span>
    </div>
  );
};

export default SensorControl;
