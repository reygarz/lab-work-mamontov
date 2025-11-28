import React, { useState } from 'react';
import { Topic } from '../types';
import { ChevronLeft, ArrowRight } from 'lucide-react';

/*
  =========================================
  ПРОСМОТР ТЕМЫ И ТЕСТ
  =========================================
*/

interface TopicViewerProps {
  topic: Topic;
  onBack: () => void;
  onNext: () => void;
  isLast: boolean;
}

const TopicViewer: React.FC<TopicViewerProps> = ({ topic, onBack, onNext, isLast }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'quiz'>('content');
  const [quizState, setQuizState] = useState<{ [key: number]: number }>({}); // questionIndex -> selectedOptionIndex
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleOptionSelect = (qIndex: number, oIndex: number) => {
    if (quizSubmitted) return;
    setQuizState(prev => ({ ...prev, [qIndex]: oIndex }));
  };

  const submitQuiz = () => {
    if (Object.keys(quizState).length < topic.quiz.length) {
      alert("Пожалуйста, ответьте на все вопросы перед проверкой.");
      return;
    }
    setQuizSubmitted(true);
  };

  const calculateScore = () => {
    let score = 0;
    topic.quiz.forEach((q, idx) => {
      if (quizState[idx] === q.correct) score++;
    });
    return score;
  };

  return (
    <section className="min-h-screen pt-24 pb-12 px-4 max-w-5xl mx-auto animate-[fadeIn_0.5s_ease-out]">
      {/* Navigation Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="hover-trigger flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-mono text-sm">НАЗАД К МЕНЮ</span>
        </button>
        
        <div className="flex items-center gap-3">
           <span className="p-2 bg-white/5 border border-white/10 rounded-lg text-white">
             {topic.icon}
           </span>
           <h2 className="text-2xl font-bold tracking-tight text-white">{topic.title}</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-white/10">
        <button
          onClick={() => setActiveTab('content')}
          className={`hover-trigger pb-3 px-2 text-sm font-medium transition-all relative ${
            activeTab === 'content' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          МАТЕРИАЛЫ
          {activeTab === 'content' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>}
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`hover-trigger pb-3 px-2 text-sm font-medium transition-all relative ${
            activeTab === 'quiz' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
          }`}
        >
          КОНТРОЛЬНЫЙ ТЕСТ
           {activeTab === 'quiz' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>}
        </button>
      </div>

      {/* Content View */}
      {activeTab === 'content' && (
        <div className="space-y-8">
          {topic.content.map((section, idx) => (
            <div key={idx} className="glass-panel p-6 sm:p-8 rounded-xl border border-white/5 hover:border-white/10 transition-colors bg-black/40">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-gray-600 text-sm font-mono">0{idx + 1}.</span>
                {section.title}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">{section.text}</p>
              
              {section.code && (
                <div className="relative mt-4 group">
                  <pre className="relative bg-[#0a0a0a] rounded-lg p-4 overflow-x-auto text-sm text-gray-300 border border-white/10">
                    <code>{section.code}</code>
                  </pre>
                </div>
              )}
            </div>
          ))}
          
          <div className="flex justify-end mt-8">
            <button 
              onClick={() => setActiveTab('quiz')}
              className="hover-trigger flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-gray-200 rounded-lg font-medium transition-all"
            >
              Пройти тест <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quiz View */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          <div className="glass-panel bg-black/40 p-6 sm:p-8 rounded-xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6">Проверка знаний</h3>
            
            <div className="space-y-8">
              {topic.quiz.map((q, qIdx) => {
                return (
                  <div key={qIdx} className="space-y-3">
                    <p className="font-medium text-gray-200 text-lg">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-2 pl-4 border-l-2 border-gray-800">
                      {q.options.map((opt, oIdx) => {
                        let btnClass = "hover-trigger w-full text-left p-3 rounded-md border text-sm transition-all ";
                        
                        if (quizSubmitted) {
                          if (oIdx === q.correct) btnClass += "border-white bg-white/10 text-white";
                          else if (quizState[qIdx] === oIdx) btnClass += "border-gray-600 bg-gray-900 text-gray-400 decoration-line-through";
                          else btnClass += "border-transparent text-gray-600 opacity-50";
                        } else {
                          if (quizState[qIdx] === oIdx) btnClass += "border-white bg-white/5 text-white";
                          else btnClass += "border-gray-800 bg-transparent hover:bg-white/5 text-gray-400";
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleOptionSelect(qIdx, oIdx)}
                            disabled={quizSubmitted}
                            className={btnClass}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              {!quizSubmitted ? (
                <button
                  onClick={submitQuiz}
                  className="hover-trigger w-full sm:w-auto px-8 py-3 bg-white hover:bg-gray-200 text-black rounded-lg font-bold transition-all"
                >
                  Завершить тест
                </button>
              ) : (
                <div className="w-full flex items-center justify-between bg-white/5 p-4 rounded-lg border border-white/10">
                  <div>
                    <span className="text-gray-400 text-sm">Результат:</span>
                    <div className="text-2xl font-bold text-white">
                      {calculateScore()} / {topic.quiz.length}
                    </div>
                  </div>
                  {!isLast && (
                    <button 
                      onClick={onNext}
                      className="hover-trigger flex items-center gap-2 px-4 py-2 border border-white/20 hover:bg-white hover:text-black rounded-md text-white text-sm font-medium transition-colors"
                    >
                      Следующая тема <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TopicViewer;