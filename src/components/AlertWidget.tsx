import { motion } from 'framer-motion';

const AlertWidget = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-alert-red text-white rounded-2xl p-5 shadow-lg relative overflow-hidden"
    >
      <div className="absolute -right-4 -top-4 text-white opacity-10">
        <span className="material-symbols-outlined text-9xl">warning</span>
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined fill-current">error</span>
          <h3 className="font-bold text-sm uppercase">Critical Alert</h3>
        </div>
        <p className="font-bold text-lg leading-tight mb-2">High Risk of Fungal Spread</p>
        <p className="text-xs text-red-100 opacity-90">Current humidity levels combined with temperature create optimal conditions for Late Blight.</p>
      </div>
    </motion.div>
  );
};

export default AlertWidget;
