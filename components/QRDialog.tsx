
import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface QRDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const QRDialog: React.FC<QRDialogProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const currentUrl = window.location.href;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl transform transition-all scale-100 animate-in fade-in zoom-in duration-300">
        <h3 className="text-2xl font-bold text-pink-600 mb-4">Share the Love!</h3>
        <p className="text-gray-600 mb-6">Let her scan this code to open her surprise!</p>
        
        <div className="bg-white p-4 rounded-2xl shadow-inner inline-block mb-6 border-4 border-pink-100">
          <QRCodeSVG value={currentUrl} size={200} level="H" includeMargin />
        </div>

        <button 
          onClick={onClose}
          className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-pink-200"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default QRDialog;
