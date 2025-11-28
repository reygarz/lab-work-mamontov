import React, { useEffect, useRef, useState } from 'react';

const LiquidCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  // Physics state for smooth "liquid" lag
  const mouse = useRef({ x: -100, y: -100 });
  const cursor = useRef({ x: -100, y: -100 });
  
  useEffect(() => {
    // Only enable on devices with fine pointers (mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;
    
    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      
      // Check for hoverable elements
      const target = e.target;

      // Safety check: Ensure target is an Element and has closest method
      // Events can fire on text nodes or document which don't have .closest()
      if (!(target instanceof Element)) {
        setIsHovering(false);
        return;
      }

      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.hover-trigger') ||
        target.classList.contains('hover-trigger');
        
      setIsHovering(!!isInteractive);
    };

    // Animation loop for fluid movement
    let animationFrame: number;
    
    const animate = () => {
      // Linear interpolation (Lerp) for smooth lag
      // 0.15 = speed of the liquid (lower is slower/thicker)
      const ease = 0.15;
      
      cursor.current.x += (mouse.current.x - cursor.current.x) * ease;
      cursor.current.y += (mouse.current.y - cursor.current.y) * ease;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursor.current.x}px, ${cursor.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center will-change-transform"
    >
      {/* 
         Liquid Glass Blob 
         - backdrop-blur: creates the glass distortion
         - bg-white/10: transparent body
         - shadow/border: volume and light reflection
      */}
      <div 
        className={`
          relative rounded-full backdrop-blur-[4px]
          transition-all duration-300 ease-out
          flex items-center justify-center
          ${isHovering ? 'w-16 h-16' : 'w-6 h-6'}
        `}
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1), inset 0 0 8px rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Specular highlight (The "Glance" on the drop) */}
        <div className={`
            absolute top-1/4 left-1/4 rounded-full bg-white opacity-40 blur-[1px]
            ${isHovering ? 'w-4 h-2' : 'w-1.5 h-1.5'}
        `}></div>
      </div>
    </div>
  );
};

export default LiquidCursor;