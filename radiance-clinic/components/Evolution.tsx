"use client";
import { useState } from 'react';

export default function Evolution() {
  // We start the slider at 50% to show a split view immediately
  const [percent, setPercent] = useState(50);

  return (
    <div className="relative w-full max-w-md aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl mx-auto border-4 border-white bg-slate-200 cursor-col-resize group">
      
      {/* Healthy Skin (The Result) - This is the background layer */}
      <div className="absolute inset-0">
         <img 
            src="/after.jpg" 
            alt="After clinical treatment, radiant healthy skin"
            className="object-cover w-full h-full" 
          />
      </div>

      {/* Dull Skin (The Problem) - This overlay gets "cut away" by the clip-path */}
      <div 
        className="absolute inset-0 border-r-2 border-white/50"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <img 
            src="/before.jpg" 
            alt="Before clinical treatment, showing melasma and dullness"
            className="object-cover w-full h-full" 
          />
      </div>

      {/* The Invisible Slider Control (Z-index keeps it on top) */}
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={percent}
        onChange={(e) => setPercent(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 z-30 cursor-col-resize"
      />
      
      {/* Visual Indicator (Floating Button) */}
      <div className="absolute bottom-8 w-full text-center z-10 pointer-events-none">
        <span className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-[10px] tracking-[0.3em] uppercase text-white border border-white/20 transition-opacity group-hover:opacity-100 opacity-80">
          Slide to Heal
        </span>
      </div>
    </div>
  );
}