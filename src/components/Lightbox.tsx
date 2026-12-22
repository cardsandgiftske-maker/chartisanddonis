import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ imageUrl, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!imageUrl) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-200"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 text-white/80 hover:text-white bg-black/50 rounded-full transition-colors z-10"
        aria-label="Close image"
      >
        <X className="w-8 h-8" />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl max-h-[90vh] flex items-center justify-center"
      >
        <img
          src={imageUrl}
          alt="High resolution view"
          referrerPolicy="no-referrer"
          className="max-w-full max-h-[88vh] object-contain border border-white/10 shadow-2xl"
        />
      </div>
    </div>
  );
};
