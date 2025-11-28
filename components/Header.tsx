import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

/* 
  =========================================
  ШАПКА САЙТА
  Менять фамилию здесь: NAME_LETTERS
  =========================================
*/

const NAME_LETTERS = ['М', 'А', 'М', 'О', 'Н', 'Т', 'О', 'В'];

const Header: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const [logoKey, setLogoKey] = useState(0);

  const restartLogoAnimation = () => {
    setLogoKey(prev => prev + 1);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/[0.03] bg-black/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Animated Logo Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onGoHome}
            title="На главную"
            className="group relative w-12 h-12 flex items-center justify-center focus:outline-none opacity-80 hover:opacity-100 transition-opacity"
          >
            {/* 
                Elegant Slow Logo 
                Changes: Slower duration (4s+), thinner stroke, subtle opacity 
            */}
            <svg 
              key={logoKey} 
              viewBox="0 0 40 40" 
              className="w-full h-full fill-none overflow-visible"
            >
              {/* Triangle part */}
              <path 
                d="M10 30 L20 10 L30 30" 
                className="stroke-white animate-[draw_4s_ease-out_forwards]" 
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="100" 
                strokeDashoffset="100"
              />
              {/* Horizontal line */}
               <path 
                d="M5 20 H35" 
                className="stroke-white animate-[draw_3.5s_ease-out_1s_forwards]" 
                strokeWidth="0.5"
                strokeDasharray="100" 
                strokeDashoffset="100"
                opacity="0.5"
              />
              {/* Circle - delayed and glowing */}
              <circle 
                cx="20" cy="20" r="14" 
                className="stroke-gray-400 animate-[drawCircle_5s_ease-in-out_forwards,pulseGlow_4s_infinite_4s]" 
                strokeWidth="1"
                strokeDasharray="150" 
                strokeDashoffset="150"
              />
            </svg>
          </button>

          <div className="h-6 w-px bg-white/5 mx-2 hidden sm:block"></div>

          {/* Restart Animation Button */}
          <button 
            onClick={restartLogoAnimation}
            className="p-1.5 rounded-full text-gray-600 hover:text-white hover:bg-white/5 transition-all focus:outline-none"
            aria-label="Перезапустить анимацию"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Separated Letters Name */}
        <div className="flex items-center space-x-1 sm:space-x-2 select-none cursor-default group">
          {NAME_LETTERS.map((letter, index) => (
            <span 
              key={index}
              className={`
                text-lg sm:text-xl font-bold tracking-widest
                transition-all duration-500
                ${index % 2 === 0 ? 'text-gray-600' : 'text-gray-700'}
                group-hover:text-white/80
              `}
              style={{
                textShadow: '0 0 0 rgba(255,255,255,0)',
                transitionDelay: `${index * 50}ms`
              }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes drawCircle {
          to { stroke-dashoffset: 0; opacity: 0.3; }
        }
        @keyframes pulseGlow {
          0%, 100% { stroke: rgba(156, 163, 175, 0.4); filter: drop-shadow(0 0 0px rgba(255,255,255,0)); }
          50% { stroke: rgba(255, 255, 255, 0.9); filter: drop-shadow(0 0 8px rgba(255,255,255,0.5)); }
        }
      `}</style>
    </header>
  );
};

export default Header;