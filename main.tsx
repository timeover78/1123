import React from 'react';
import { Mission, MissionCategory } from '../types';
import { RefreshCw, CheckCircle2, Sparkles, Wand2, Tag } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface MissionCardProps {
  mission: Mission | null;
  isLoading: boolean;
  isTodayCompleted: boolean;
  selectedCategory: MissionCategory;
  soundEnabled: boolean;
  onSelectCategory: (category: MissionCategory) => void;
  onGenerateNewMission: () => void;
  onCompleteMission: () => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({
  mission,
  isLoading,
  isTodayCompleted,
  selectedCategory,
  soundEnabled,
  onSelectCategory,
  onGenerateNewMission,
  onCompleteMission,
}) => {
  const categories: { key: MissionCategory; label: string; emoji: string }[] = [
    { key: 'all', label: '전체', emoji: '🌈' },
    { key: 'self', label: '자아존중감', emoji: '🌟' },
    { key: 'school', label: '학교&친구', emoji: '🏫' },
    { key: 'family', label: '가족&저녁', emoji: '🏡' },
    { key: 'habit', label: '기분좋은습관', emoji: '🥤' },
    { key: 'creative', label: '창의성재미', emoji: '🎨' },
  ];

  const handleRefresh = () => {
    soundManager.playPop(soundEnabled);
    onGenerateNewMission();
  };

  const handleCategoryClick = (cat: MissionCategory) => {
    soundManager.playPop(soundEnabled);
    onSelectCategory(cat);
  };

  const handleComplete = () => {
    soundManager.playPop(soundEnabled);
    onCompleteMission();
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 shadow-2xl shadow-indigo-100/60 border border-indigo-50 relative overflow-hidden">
      {/* Category Pills Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider">
            Today's Mission
          </span>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => handleCategoryClick(cat.key)}
                className={`px-3.5 py-1.5 rounded-2xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Mission Content Area */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin mb-4" />
          <p className="text-lg font-bold text-slate-700 animate-pulse">
            AI가 맞춤 행복 미션을 추천하는 중... ✨
          </p>
          <p className="text-xs text-slate-400 mt-1">
            학교, 친구, 가족과 함께할 수 있는 특별한 미션을 준비하고 있어요!
          </p>
        </div>
      ) : mission ? (
        <div className="relative">
          {/* Mission Tag / AI Badge */}
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              <span>{mission.category}</span>
            </span>

            {mission.isAiGenerated ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                <span>Gemini 3.6 Flash AI 맞춤 생성</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
                <span>추천 미션</span>
              </span>
            )}
          </div>

          {/* Mission Content Box */}
          <div className="min-h-[180px] sm:min-h-[220px] flex flex-col justify-center my-4 p-4 sm:p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-4xl sm:text-5xl shrink-0">
                {mission.emoji}
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug text-slate-800 mb-2">
                  "{mission.title}"
                </h3>
                <p className="text-slate-500 text-base sm:text-lg font-medium leading-relaxed">
                  {mission.description}
                </p>
              </div>
            </div>
          </div>

          {/* Action Grid: Completed / Refresh */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {isTodayCompleted ? (
              <div className="h-16 sm:h-20 bg-emerald-600 text-white rounded-3xl text-xl font-bold shadow-lg shadow-emerald-200 flex items-center justify-center gap-3 col-span-1 sm:col-span-2">
                <CheckCircle2 className="w-7 h-7 text-emerald-200" />
                <span>오늘 미션 완수 완료! 💮</span>
              </div>
            ) : (
              <>
                <button
                  onClick={handleComplete}
                  className="h-16 sm:h-20 bg-indigo-600 hover:bg-indigo-700 text-white rounded-3xl text-xl sm:text-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-3 transition-all transform active:scale-95"
                >
                  <span>미션 완료!</span>
                  <CheckCircle2 className="w-7 h-7 text-indigo-200" />
                </button>

                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="h-16 sm:h-20 bg-white border-2 border-slate-100 hover:bg-slate-50 text-slate-600 rounded-3xl text-lg sm:text-xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  <RefreshCw className="w-5 h-5 text-slate-400" />
                  <span>다른 미션 받기</span>
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
