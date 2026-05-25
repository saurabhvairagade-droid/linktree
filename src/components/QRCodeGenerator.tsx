import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, X } from 'lucide-react';

export const QRCodeGenerator: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="neu-card p-8 mb-4 flex flex-col items-center gap-6"
          >
            <div className="flex justify-between w-full items-center">
              <span className="tag-label text-text-label">Share link hub</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full neu-card !shadow-sm hover:!shadow-inner transition-all"
              >
                <X size={14} className="text-text-secondary" />
              </button>
            </div>
            
            <div className="p-4 bg-surface rounded-2xl neu-inset border border-white/50">
              <QRCodeSVG 
                value={currentUrl} 
                size={160}
                level="H"
                fgColor="#2D3436"
                bgColor="transparent"
              />
            </div>
            
            <p className="font-ui text-[12px] text-text-secondary text-center max-w-[160px] font-light">
              Scan to view on your device
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-surface flex items-center justify-center rounded-full neu-card text-text-primary transition-all border border-white/20"
      >
        {isOpen ? <X size={24} /> : <QrCode size={24} />}
      </motion.button>
    </div>
  );
};
