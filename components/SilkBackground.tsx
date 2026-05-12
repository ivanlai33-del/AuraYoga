
import React from 'react';

const SilkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#FDFBF7]">
      {/* Primary Flowing Silk Blobs */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-30 mix-blend-multiply blur-[100px] animate-silk-flow-1"
        style={{ background: 'radial-gradient(circle, #4B5D43 0%, transparent 70%)' }}
      ></div>
      <div 
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 mix-blend-multiply blur-[120px] animate-silk-flow-2"
        style={{ background: 'radial-gradient(circle, #C5A059 0%, transparent 70%)' }}
      ></div>
      <div 
        className="absolute top-[30%] right-[10%] w-[40%] h-[40%] rounded-full opacity-10 mix-blend-multiply blur-[80px] animate-silk-flow-3"
        style={{ background: 'radial-gradient(circle, #4B5D43 0%, transparent 70%)' }}
      ></div>

      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      
      {/* Dynamic Light Sweep Layer */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 animate-light-sweep pointer-events-none"></div>
    </div>
  );
};

export default SilkBackground;
