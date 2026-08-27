import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot } from 'lucide-react';
import { useState } from 'react';

interface ChatInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatInterface = ({ isOpen, onClose }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: "Hello! I've analyzed your crop data. The high humidity puts your potatoes at risk of Late Blight. How can I assist?" }
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickPrompts = [
    "Fungicide Recommendations",
    "Preventative Steps",
    "Supplier Stock"
  ];

  const sendQuery = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);

    let botResponse = "Checking nearby suppliers for metalaxyl-based treatments...";
    if (text.includes("Fungicide")) {
      botResponse = "Recommended treatments: Metalaxyl, Mancozeb, or Chlorothalonil. Apply during early morning hours.";
    } else if (text.includes("Preventative")) {
      botResponse = "Ensure 2-meter row spacing, reduce overhead irrigation, and apply protective copper spray.";
    } else if (text.includes("Supplier")) {
      botResponse = "AgroSupply Co. has 15 units of Ridomil Gold in stock, located 4.2 km away.";
    }

    setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: botResponse }]);
    }, 800);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    sendQuery(inputValue);
    setInputValue("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-24 right-4 md:right-8 w-80 md:w-96 h-[500px] bg-cream rounded-2xl shadow-2xl border-2 border-deep-olive flex flex-col z-50 overflow-hidden"
        >
          {/* Header */}
          <div className="bg-deep-olive p-4 flex justify-between items-center text-cream">
             <div className="flex items-center gap-2">
                <Bot size={24} className="text-lime-green" />
                <span className="font-bold">Agro Intelligence</span>
             </div>
             <button onClick={onClose} className="hover:text-lime-green transition-colors">
                <X size={20} />
             </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-white/50 space-y-4 custom-scrollbar">
             {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 items-start ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.sender === 'bot' ? 'bg-deep-olive text-lime-green' : 'bg-lime-green text-deep-olive'}`}>
                        {msg.sender === 'bot' ? <Bot size={16} /> : <span className="font-bold text-xs">JD</span>}
                    </div>
                    <div className={`p-3 rounded-2xl shadow-sm text-sm max-w-[80%] ${msg.sender === 'bot' ? 'bg-white text-gray-700 border border-gray-100 rounded-tl-none' : 'bg-deep-olive text-cream rounded-tr-none'}`}>
                        {msg.text}
                    </div>
                </div>
             ))}
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex gap-1.5 overflow-x-auto custom-scrollbar">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => sendQuery(prompt)}
                className="text-[11px] font-medium bg-cream hover:bg-lime-green text-deep-olive border border-deep-olive/30 px-2.5 py-1 rounded-full whitespace-nowrap transition-colors flex-shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
             <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about crop health..."
                className="flex-1 bg-gray-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-deep-olive focus:outline-none"
             />
             <button onClick={handleSend} className="bg-deep-olive text-lime-green p-2 rounded-xl hover:bg-[#4A5925] transition-colors">
                <Send size={20} />
             </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatInterface;
