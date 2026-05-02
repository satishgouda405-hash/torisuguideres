import { useState } from 'react';
import { MessageCircle, X, ChevronRight } from 'lucide-react';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickMessages = [
    'Check trek availability',
    'Get full pricing details',
    'Ask about group discounts',
    'Corporate booking inquiry',
  ];

  const handleQuickMessage = (msg: string) => {
    const encoded = encodeURIComponent(`Hi! I'm interested in Aethera Adventures. ${msg}`);
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank');
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isOpen
            ? 'bg-gray-800 rotate-0'
            : 'bg-[#25D366] animate-pulse-glow hover:scale-110'
        }`}
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={28} className="text-white fill-white" />
        )}
      </button>

      {/* Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-rise">
          {/* Header */}
          <div className="bg-[#25D366] p-5 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle size={24} className="fill-white" />
              </div>
              <div>
                <h4 className="font-medium">Aethera Adventures</h4>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  <span className="text-xs text-white/80">Typically replies in 5 mins</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Options */}
          <div className="p-5">
            <p className="text-sm text-[#6F6F6F] mb-4">
              Hi there! How can we help you plan your adventure?
            </p>
            <div className="space-y-2">
              {quickMessages.map((msg) => (
                <button
                  key={msg}
                  onClick={() => handleQuickMessage(msg)}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-left group"
                >
                  <span className="text-sm font-medium">{msg}</span>
                  <ChevronRight
                    size={16}
                    className="text-[#6F6F6F] group-hover:translate-x-1 transition-transform"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Custom Message */}
          <div className="p-4 border-t border-gray-100">
            <button
              onClick={() => handleQuickMessage('I have a question about your adventures.')}
              className="w-full py-3 rounded-full border-2 border-[#25D366] text-[#25D366] text-sm font-medium hover:bg-[#25D366] hover:text-white transition-all"
            >
              Start Custom Chat
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;
