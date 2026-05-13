import React, { useState } from 'react';
import { useProgressStore } from '../store/useProgressStore';
import { SKILL_LEVEL_ELO } from '../data/eloConstants';
import { Target, Zap, Brain, Flame } from 'lucide-react';

export const Onboarding: React.FC = () => {
  const setOnboardingData = useProgressStore(state => state.setOnboardingData);
  
  const [skillLevel, setSkillLevel] = useState<number | null>(null);
  const [dailyGoal, setDailyGoal] = useState<number>(3); // Default to Normal (3)

  const handleComplete = () => {
    if (skillLevel !== null) {
      setOnboardingData(skillLevel, dailyGoal);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient glow specific to onboarding */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="card max-w-2xl w-full p-10 space-y-12 animate-fade-in text-center relative z-10 border-white/10 bg-slate-900/60 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        
        <div>
          <h1 className="text-5xl font-bold mb-4 brand-font text-white drop-shadow-md">Welcome to Kata Machine</h1>
          <p className="text-secondary text-lg">Let's calibrate your starting point to personalize your mastery journey.</p>
        </div>

        {/* Skill Level Selection */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center justify-center gap-3 text-emerald-400">
            <Brain size={24} /> What is your current DSA skill level?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { level: SKILL_LEVEL_ELO.BEGINNER, label: 'Beginner', desc: 'New to algorithms' },
              { level: SKILL_LEVEL_ELO.INTERMEDIATE, label: 'Intermediate', desc: 'Solved some LeetCode' },
              { level: SKILL_LEVEL_ELO.ADVANCED, label: 'Advanced', desc: 'Comfortable with Hard' }
            ].map(opt => (
              <button
                key={opt.label}
                onClick={() => setSkillLevel(opt.level)}
                className={`p-6 border-2 rounded-xl text-left transition-all hover-lift ${
                  skillLevel === opt.level 
                    ? 'border-emerald-500 bg-emerald-900/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]' 
                    : 'border-white/5 bg-slate-800/40 hover:border-white/20'
                }`}
              >
                <div className={`font-bold text-xl mb-2 ${skillLevel === opt.level ? 'text-emerald-400' : 'text-white'}`}>{opt.label}</div>
                <div className="text-sm text-slate-400">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Daily Goal Selection */}
        <div className="space-y-6 pt-4 border-t border-white/5">
          <h2 className="text-2xl font-semibold flex items-center justify-center gap-3 text-blue-400">
            <Target size={24} /> Choose your Daily Goal
          </h2>
          <p className="text-sm text-slate-400">You can earn Streak Freezes to protect your streak on busy days.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { goal: 1, label: 'Easy', icon: <Zap size={18} /> },
              { goal: 3, label: 'Normal', icon: <Flame size={18} /> },
              { goal: 5, label: 'Hard', icon: <Flame size={18} className={dailyGoal === 5 ? 'text-white' : 'text-orange-500'} /> }
            ].map(opt => (
              <button
                key={opt.label}
                onClick={() => setDailyGoal(opt.goal)}
                className={`p-4 border-2 rounded-xl flex items-center justify-center gap-3 transition-all hover-lift ${
                  dailyGoal === opt.goal 
                    ? 'border-blue-500 bg-blue-900/30 shadow-[0_0_20px_rgba(59,130,246,0.2)] text-white' 
                    : 'border-white/5 bg-slate-800/40 hover:border-white/20 text-slate-300'
                }`}
              >
                {opt.icon}
                <div className="font-bold">{opt.goal} {opt.goal === 1 ? 'Kata' : 'Katas'} / Day</div>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-8">
          <button 
            onClick={handleComplete}
            disabled={skillLevel === null}
            className={`w-full py-5 rounded-xl font-bold text-xl transition-all flex items-center justify-center gap-3 ${
              skillLevel !== null 
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-900 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] transform hover:-translate-y-1' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
            }`}
          >
            Begin Mastery <Target size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};
