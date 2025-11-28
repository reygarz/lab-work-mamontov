import React from 'react';
import { TOPICS } from '../data';
import { ArrowRight } from 'lucide-react';

interface NavigationProps {
  onSelectTopic: (id: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 relative">
       <div className="mb-12 text-center animate-[fadeIn_0.5s_ease-out]">
          <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Учебные модули</h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Выберите тему для начала изучения. Каждый модуль содержит теорию и практику.
          </p>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOPICS.map((topic, index) => (
          <div 
            key={topic.id}
            className="group relative cursor-pointer rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/30 hover:bg-white/[0.05] transition-all duration-300"
            onClick={() => onSelectTopic(topic.id)}
            style={{ animation: `fadeIn 0.6s ease-out ${index * 0.1}s backwards` }}
          >
            <div className="p-6 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#111] border border-white/10 flex items-center justify-center text-white mb-4 group-hover:scale-105 transition-transform">
                  {topic.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-wide">{topic.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 border-l border-white/10 pl-3">
                  {topic.description}
                </p>
              </div>
              
              <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-colors mt-auto pt-4 border-t border-white/5">
                Открыть модуль <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Navigation;