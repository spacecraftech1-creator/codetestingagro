import { motion } from 'framer-motion';

const AnalysisResult = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-panel rounded-3xl p-6 flex-1 border-2 border-lime-green shadow-lg flex flex-col relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 bg-lime-green text-deep-olive text-xs font-bold px-4 py-1 rounded-bl-xl">
        Analysis Complete
      </div>
      <div className="flex items-start gap-4 mb-6 mt-2">
        <div className="w-24 h-24 bg-gray-200 rounded-xl overflow-hidden shadow-inner flex-shrink-0">
          <img
            alt="Leaf Sample"
            className="w-full h-full object-cover opacity-80 mix-blend-multiply"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-Jr56mjHFX8Nq9DQsr3mJLlFumu1emw6CuZufqgJtmZa6IwdPTSDP-oof9Sbe8JdkqgJx0xr34bqZntaFjMMoZhR5nyMSlfAmyObtJXgI0Dq58gB8WB8rEbIw0pn7GxihlOvkoQX4QaYS2t-Bdhk8Il5tjcK-zqklWpFKaBukwdvd6hylWQVxC9h3k8gEEeunX-cOuB9JwjtqlD3UrR5rg4gP8GU4jDByI_zWct43vfa27P8QGp9CbOc7PL1-0ejZ26w3f8PUqSw"
          />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-deep-olive leading-none mb-1">Late Blight</h3>
          <p className="text-sm text-gray-500 italic mb-2">Phytophthora infestans</p>
          <div className="flex items-center gap-2">
            <span className="bg-deep-olive text-cream px-2 py-0.5 rounded text-xs font-bold">94% Confidence</span>
            <span className="text-alert-red font-bold text-xs flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">hourglass_top</span>
              Critical Window: 14h
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white/60 rounded-xl p-4 mb-6 flex-1 overflow-y-auto">
        <h4 className="font-bold text-sm mb-2 text-deep-olive">AI Assessment</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          Visual markers indicate advanced stage infection manifesting as dark, water-soaked lesions on leaf tips. The white fungal growth on the underside confirms active sporulation. Immediate fungicide application is required to prevent yield loss. Recommended intervention involves metalaxyl-based compounds.
        </p>
      </div>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-primary w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-md"
      >
        <span className="material-symbols-outlined">share_location</span>
        Locate Treatment
      </motion.button>
    </motion.div>
  );
};

export default AnalysisResult;
