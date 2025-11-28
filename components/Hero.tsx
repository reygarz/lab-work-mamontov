import React, { useEffect, useRef } from 'react';

const Hero: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let mouseX = -9999;
    let mouseY = -9999;
    
    // Animation Phases
    let phase = 0; 
    let phaseTimer = 0;
    
    // "Chad" Side Profile Polygon
    const profilePolygon = [
      {x: 0.5, y: 0.1},   // Top head
      {x: 0.75, y: 0.12}, // Back head top
      {x: 0.82, y: 0.4},  // Back head mid
      {x: 0.78, y: 0.65}, // Neck start back
      {x: 0.75, y: 0.9},  // Neck bottom back
      {x: 0.45, y: 0.9},  // Neck bottom front
      {x: 0.48, y: 0.65}, // Neck/Jaw junction
      {x: 0.40, y: 0.62}, // Strong Jaw corner
      {x: 0.30, y: 0.58}, // Chin bottom
      {x: 0.28, y: 0.52}, // Chin tip (sharp)
      {x: 0.32, y: 0.48}, // Under lip
      {x: 0.30, y: 0.45}, // Upper lip
      {x: 0.33, y: 0.42}, // Under nose
      {x: 0.25, y: 0.38}, // Nose tip (sharp)
      {x: 0.35, y: 0.32}, // Bridge of nose (deep set eyes)
      {x: 0.38, y: 0.25}, // Forehead
      {x: 0.45, y: 0.15}, // Hairline
    ];

    const resizeCanvas = () => {
      if (containerRef.current && canvas) {
        // Set actual canvas size to match display size for retina sharpness
        const dpr = window.devicePixelRatio || 1;
        canvas.width = containerRef.current.clientWidth * dpr;
        canvas.height = containerRef.current.clientHeight * dpr;
        ctx.scale(dpr, dpr);
        
        // Logical width/height for calculations
        initParticles(containerRef.current.clientWidth, containerRef.current.clientHeight);
      }
    };

    const isPointInPolygon = (x: number, y: number, polygon: {x:number, y:number}[]) => {
      let inside = false;
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].x, yi = polygon[i].y;
        const xj = polygon[j].x, yj = polygon[j].y;
        const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) inside = !inside;
      }
      return inside;
    };

    class Particle {
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      size: number;
      baseColor: string;
      vx: number;
      vy: number;
      friction: number;
      ease: number;
      randomOffset: number; 

      constructor(targetX: number, targetY: number, width: number, height: number) {
        this.targetX = targetX;
        this.targetY = targetY;
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = 0;
        this.vy = 0;
        this.size = Math.random() * 1.5 + 0.5;
        const grey = Math.floor(Math.random() * 155 + 100); 
        this.baseColor = `rgba(${grey}, ${grey}, ${grey}, ${Math.random() * 0.6 + 0.2})`;
        this.friction = 0.94; // Higher friction for smoother feel
        this.ease = Math.random() * 0.04 + 0.01;
        this.randomOffset = Math.random() * 100;
      }

      update(width: number, height: number) {
        let destX = this.targetX;
        let destY = this.targetY;

        if (phase === 1) { // WIND FLOW
          const time = Date.now() * 0.001;
          const noiseX = Math.sin(time + this.targetY * 0.02 + this.randomOffset) * 15;
          const noiseY = Math.cos(time + this.targetX * 0.02) * 5;
          destX += noiseX;
          destY += noiseY;
        } else if (phase === 2) { // DISPERSE
          const dx = this.x - width / 2;
          const dy = this.y - height / 2;
          destX += dx * 1.5;
          destY += dy * 1.5;
        }

        // Mouse Repulsion
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 100;
        
        if (distance < maxDist) {
          const force = (maxDist - distance) / maxDist;
          const angle = Math.atan2(dy, dx);
          this.vx -= Math.cos(angle) * force * 1.5;
          this.vy -= Math.sin(angle) * force * 1.5;
        }

        const ex = destX - this.x;
        const ey = destY - this.y;
        
        this.vx += ex * this.ease;
        this.vy += ey * this.ease;
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.baseColor;
        ctx.fillRect(this.x, this.y, this.size, this.size);
      }
    }

    const initParticles = (w: number, h: number) => {
      particles = [];
      const scale = Math.min(w, h) * 0.7; 
      const offsetX = (w - scale) / 2;
      const offsetY = (h - scale) / 2;
      const gap = 6; 
      
      const screenPolygon = profilePolygon.map(p => ({
        x: p.x * scale + offsetX,
        y: p.y * scale + offsetY
      }));

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const px = x + (Math.random() - 0.5) * 2;
          const py = y + (Math.random() - 0.5) * 2;
          if (isPointInPolygon(px, py, screenPolygon)) {
            particles.push(new Particle(px, py, w, h));
          }
        }
      }
      
      // Add Stream particles
      for(let i = 0; i < 300; i++) {
         const px = (Math.random() * 0.3 + 0.6) * scale + offsetX; 
         const py = (Math.random() * 0.8 + 0.1) * scale + offsetY;
         if(!isPointInPolygon(px, py, screenPolygon)) {
             particles.push(new Particle(px, py, w, h));
         }
      }
    };

    const animate = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      ctx.clearRect(0, 0, w, h); 
      
      particles.forEach(p => {
        p.update(w, h);
        p.draw();
      });

      phaseTimer++;
      if (phase === 0 && phaseTimer > 200) { phase = 1; phaseTimer = 0; }
      else if (phase === 1 && phaseTimer > 600) { phase = 2; phaseTimer = 0; }
      else if (phase === 2 && phaseTimer > 80) { phase = 0; phaseTimer = 0; }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouseX = -9999; mouseY = -9999;
    }

    window.addEventListener('resize', resizeCanvas);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-8 relative overflow-hidden">
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left: Clean Text Content */}
        <div className="space-y-8 text-center lg:text-left order-2 lg:order-1 select-none">
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tighter leading-tight">
            Лабораторная
            <br />
            работа
          </h1>
          
          <p className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light border-l-2 border-white/20 pl-6">
             Исследование современных веб-технологий. 
             <span className="block mt-2 text-white/80">Canvas API • React • TypeScript</span>
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={onStart}
              className="relative px-8 py-3.5 bg-white text-black rounded-lg font-bold transition-all hover:bg-gray-200 active:scale-[0.98]"
            >
              Начать изучение
            </button>
          </div>
        </div>

        {/* Right: Canvas Portrait */}
        <div ref={containerRef} className="relative order-1 lg:order-2 h-[500px] w-full flex justify-center items-center">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;