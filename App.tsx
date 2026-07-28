import React from 'react';
import { Sparkles, Flame, Settings, Rocket, BookOpen } from 'lucide-react';

interface HeaderProps {
  streak: number;
  mascotEmoji: string;
  onOpenSettings: () => void;
  onOpenDeployGuide: () => void;
  onOpenHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  streak,
  mascotEmoji,
  onOpenSettings,
  onOpenDeployGuide,
  onOpenHistory,
}) => {
  return (
    <header className="w-full max-w-4xl mx-auto px-2 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
      {/* App Branding */}
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-sm transform hover:scale-105 transition-transform duration-200 shrink-0">
          {mascotEmoji}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800">
              아침 햇살 미션
            </h1>
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            매일 아침 스스로 채우는 자아존중감 ☀️
          </p>
        </div>
      </div>

      {/* Action Buttons & Streak Counter */}
      <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-end w-full sm:w-auto">
        {/* Streak Counter Badge */}
        <div className="bg-white px-5 py-2.5 rounded-full border-2 border-orange-100 flex items-center gap-2.5 shadow-sm">
          <Flame className="w-5 h-5 text-orange-500 animate-bounce" />
          <span className="text-orange-500 font-bold text-sm sm:text-base">
            🔥 {streak}일째 성공 중!
          </span>
        </div>

        {/* History Log */}
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl transition-colors"
          title="성장 일기장 보기"
        >
          <BookOpen className="w-4 h-4 text-slate-600" />
          <span>일기장</span>
        </button>

        {/* Deploy Guide */}
        <button
          onClick={onOpenDeployGuide}
          className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl border border-indigo-100 transition-colors"
          title="1분 배포 가이드"
        >
          <Rocket className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span>배포 가이드</span>
        </button>

        {/* Settings Button */}
        <button
          onClick={onOpenSettings}
          className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-colors shadow-xs"
          title="설정 및 API 키"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
