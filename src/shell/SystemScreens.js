import React, { useEffect } from "react";
import { Monitor } from "lucide-react";

export const BootScreen = ({ onBooted }) => {
  useEffect(() => {
    const timer = window.setTimeout(onBooted, 1400);
    return () => window.clearTimeout(timer);
  }, [onBooted]);
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#060b11] text-white">
      <div className="h-20 w-20 rounded-[28px] border border-cyan-300/20 bg-white/5 p-5">
        <Monitor className="h-full w-full text-cyan-300" />
      </div>
      <p className="mt-5 text-lg">Portfolio OS</p>
      <div className="mt-5 h-1.5 w-60 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 animate-pulse" />
      </div>
    </div>
  );
};

export const PowerOffScreen = () => (
  <div className="absolute inset-0 z-50 flex items-center justify-center bg-black text-slate-500">
    It is now safe to close the window.
  </div>
);

