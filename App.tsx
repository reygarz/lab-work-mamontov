import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import TopicViewer from './components/TopicViewer';
import { ViewState } from './types';
import { TOPICS } from './data';

function App() {
  const [view, setView] = useState<ViewState>('HERO');

  const handleStart = () => {
    setView('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (id: string) => {
    setView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setView('HOME');
  };

  const handleNextTopic = (currentId: string) => {
    const currentIndex = TOPICS.findIndex(t => t.id === currentId);
    if (currentIndex < TOPICS.length - 1) {
      handleSelectTopic(TOPICS[currentIndex + 1].id);
    } else {
      handleGoHome();
    }
  };

  const currentTopic = TOPICS.find(t => t.id === view);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#050505] text-slate-200 overflow-x-hidden selection:bg-white/20">
      
      {/* Global Background - Pure Black with subtle grid only */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
          }}
        ></div>
      </div>

      <Header onGoHome={() => setView('HERO')} />
      
      <main className="flex-grow relative z-10">
        {view === 'HERO' && (
          <Hero onStart={handleStart} />
        )}

        {view === 'HOME' && (
          <section className="min-h-screen pt-20">
             <Navigation onSelectTopic={handleSelectTopic} />
          </section>
        )}

        {currentTopic && (
          <TopicViewer 
            topic={currentTopic} 
            onBack={handleGoHome}
            onNext={() => handleNextTopic(currentTopic.id)}
            isLast={TOPICS[TOPICS.length - 1].id === currentTopic.id}
          />
        )}
      </main>

      <Footer />
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default App;