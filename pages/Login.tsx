
import React, { useState } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { getLineLoginUrl } from '../lib/lineAuth';

const Login: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLineLogin = () => {
    window.location.href = getLineLoginUrl();
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-8 animate-fade-in py-20">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-2xl rounded-[4rem] shadow-2xl border-silk overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-accent-gold/20"></div>
        <div className="bg-primary-900/5 p-12 text-center space-y-4">
          <div className="flex justify-center mb-2">
            <Sparkles className="text-accent-gold animate-pulse" size={24} />
          </div>
          <span className="font-cinzel text-4xl font-bold text-primary-900 tracking-[0.2em] uppercase block">AURAYOGA<span className="text-accent-gold">.</span></span>
          <div className="text-[10px] font-bold tracking-[0.5em] text-primary-900/40 uppercase">The Silk Sanctuary</div>
        </div>

        <div className="p-12 space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Welcome Home</h2>
            <p className="text-[11px] font-light tracking-[0.1em] text-primary-900/40 uppercase leading-relaxed">Connect your essence to continue the journey of mindful existence.</p>
          </div>

          <button
            onClick={handleLineLogin}
            disabled={isLoading}
            className="w-full py-6 bg-[#06C755] text-white rounded-full font-bold tracking-[0.3em] text-[10px] uppercase shadow-2xl shadow-green-500/20 hover:bg-[#05b34c] hover:-translate-y-1 transition-all duration-700 flex items-center justify-center gap-4 disabled:opacity-50"
          >
            {isLoading ? (
              'Processing...'
            ) : (
              <>
                <div className="w-8 h-8 rounded-full bg-white text-[#06C755] flex items-center justify-center text-xs font-bold">L</div>
                <span>Connect via LINE</span>
              </>
            )}
          </button>

          {window.location.hostname === 'localhost' && (
            <button
              onClick={() => {
                const currentUrl = new URL(window.location.href);
                currentUrl.searchParams.set('dev', 'admin');
                window.location.href = currentUrl.toString();
              }}
              className="w-full py-4 border border-accent-gold/20 text-primary-900/20 rounded-full text-[9px] font-bold tracking-[0.3em] uppercase hover:text-primary-900 hover:border-primary-900 transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>[DEV] Bypass to Sanctuary Admin</span>
            </button>
          )}
        </div>

        <div className="bg-primary-900/5 p-6 text-center text-[8px] font-bold tracking-[0.3em] text-primary-900/20 uppercase">
          By entering, you honor our privacy terms and sanctuary policies.
        </div>
      </div>
    </div>
  );
};

export default Login;
