import React, { useState } from 'react';
import { X, Lock, KeyRound, AlertCircle, Sparkles } from 'lucide-react';
import { adminLogin } from '../../services/storage';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = adminLogin(passcode);
      setLoading(false);
      if (result.success) {
        setPasscode('');
        onSuccess();
      } else {
        setError(result.error || 'Invalid passcode');
      }
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#E8DFC9] w-full max-w-md p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-[#7A7265] hover:text-[#141414] p-1"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-[#141414] text-[#C5A869] mx-auto flex items-center justify-center rounded-full mb-3 shadow-md">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-2xl font-medium text-[#141414]">Studio Atelier Portal</h2>
          <p className="text-xs text-[#7A7265] mt-1">
            Sign in to manage Chartis &amp; Donis portfolio, categories &amp; contact settings.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1.5">
              Studio Passcode / Key
            </label>
            <div className="relative">
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (e.g. chartis2026)"
                autoFocus
                required
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] pl-10 pr-4 py-3 text-sm text-[#141414] focus:outline-none focus:border-[#C5A869] focus:ring-1 focus:ring-[#C5A869]"
              />
              <KeyRound className="w-4 h-4 text-[#8A8275] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <p className="text-[11px] text-[#8A8275] mt-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#C5A869]" />
              <span>Default studio key: <strong>chartis2026</strong></span>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#2C2C2C] active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Access Admin Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
