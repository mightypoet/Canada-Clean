import { useState, useRef, TouchEvent, MouseEvent as ReactMouseEvent } from 'react';

interface Props {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function ImageComparison({ beforeImage, afterImage, beforeLabel = "Before", afterLabel = "After" }: Props) {
  const [sliderPosition, setSliderPosition] = useState(55);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: ReactMouseEvent) => {
    if (e.buttons === 1 || e.buttons === 0) handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[240px] md:h-[280px] overflow-hidden rounded-2xl cursor-ew-resize select-none bg-slate-200 group"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      <img 
        src={afterImage} 
        alt="After" 
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none" 
      />
      <div className="absolute top-2 left-2 bg-white/80 px-2 py-1 rounded text-[10px] font-bold text-sky-600 z-10 transition-opacity uppercase tracking-wider shadow-sm">
        {afterLabel}
      </div>
      
      <div 
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img 
          src={beforeImage} 
          alt="Before" 
          className="absolute top-0 left-0 w-full h-full object-cover" 
          style={{ filter: "sepia(0.3) blur(1px) contrast(0.85) brightness(0.85)" }}
        />
        <div className="absolute top-2 right-2 bg-black/50 px-2 py-1 rounded text-[10px] font-bold text-white z-10 transition-opacity uppercase tracking-wider backdrop-blur-sm">
          {beforeLabel}
        </div>
      </div>
      
      {/* The border line and handle */}
      <div 
        className="absolute top-0 bottom-0 bg-white w-[3px] -ml-[1.5px] z-20 flex items-center justify-center cursor-ew-resize"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-10 h-10 bg-white text-sky-500 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] pointer-events-none transition-transform group-hover:scale-110 ml-0.5">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7l-4 4m0 0l4 4m-4-4h16m-4-4l4 4m0 0l-4 4" />
          </svg>
        </div>
      </div>
    </div>
  );
}
