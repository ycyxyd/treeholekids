import React from 'react';
import { useTheme } from '../context/ThemeContext';
import WeatherBackground from '../components/Island/WeatherBackground';
import WeeklyReport from '../components/Parents/WeeklyReport';
import { Activity, Heart, Brain, ShieldCheck } from 'lucide-react';

const Parents = () => {
    const { currentTheme } = useTheme();

    const stats = [
        { icon: <Heart size={20} />, label: "Avg Mood", value: "Happy", color: "bg-pink-100 text-pink-500" },
        { icon: <Activity size={20} />, label: "Entries", value: "12", color: "bg-blue-100 text-blue-500" },
        { icon: <Brain size={20} />, label: "Focus Time", value: "45m", color: "bg-purple-100 text-purple-500" },
    ];

    return (
        <div className="relative min-h-full p-8 pt-12 pb-32 flex flex-col items-center">
            <WeatherBackground />

            <h1 className="text-3xl font-bold mb-6 text-center drop-shadow-sm">Parent Center</h1>

            <div className="w-full max-w-md space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                        <div key={index} className="glass-panel p-4 rounded-2xl flex flex-col items-center text-center">
                            <div className={`p-2 rounded-full mb-2 ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <span className="text-xs opacity-60 mb-1">{stat.label}</span>
                            <span className="font-bold text-lg">{stat.value}</span>
                        </div>
                    ))}
                </div>

                {/* Weekly Report */}
                <WeeklyReport />

                {/* Suggestions */}
                <div className="glass-panel p-6 rounded-3xl w-full">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-full bg-green-100 text-green-600">
                            <ShieldCheck size={24} />
                        </div>
                        <h2 className="font-bold text-lg">Suggestions</h2>
                    </div>
                    <ul className="space-y-3">
                        <li className="flex gap-3 items-start text-sm opacity-80">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                            Encourage more outdoor activities this weekend.
                        </li>
                        <li className="flex gap-3 items-start text-sm opacity-80">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                            Try the "Breathing Game" together before bed.
                        </li>
                        <li className="flex gap-3 items-start text-sm opacity-80">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                            Ask about their "Growth Tree" progress.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Parents;
