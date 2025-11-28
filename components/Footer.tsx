import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-auto border-t border-slate-800 bg-slate-900/50 text-center relative z-10">
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-slate-300 font-medium mb-2 tracking-wide">Лабораторная работа по информатике</h3>
        <p className="text-slate-500 text-sm">
          Выполнил: <span className="text-slate-400 font-medium">Мамонтов Арсений Алексеевич</span>
        </p>
        <p className="text-slate-600 text-xs mt-1">Группа 5375</p>
        <div className="mt-4 text-slate-700 text-xs font-mono">2025 год</div>
      </div>
    </footer>
  );
};

export default Footer;