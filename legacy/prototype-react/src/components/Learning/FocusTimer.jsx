import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const FocusTimer = () => {
    const { currentTheme } = useTheme();
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus' or 'break'

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound or notify
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="glass-panel p-6 rounded-3xl w-full flex flex-col items-center">
            <div className="flex gap-2 mb-6 bg-white/50 p-1 rounded-xl">
                <button
                    onClick={() => switchMode('focus')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'focus' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'
                        }`}
                >
                    Focus
                </button>
                <button
                    onClick={() => switchMode('break')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'break' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'
                        }`}
                >
                    Break
                </button>
            </div>

            <div className="relative mb-8">
                <div className="text-6xl font-bold text-slate-700 font-mono tracking-wider">
                    {formatTime(timeLeft)}
                </div>
                {mode === 'break' && (
                    <div className="absolute -right-8 -top-4 text-orange-400 animate-bounce">
                        <Coffee size={24} />
                    </div>
                )}
            </div>

            <div className="flex gap-4">
                <button
                    onClick={toggleTimer}
                    className={`p-4 rounded-full text-white shadow-lg transition-transform active:scale-95 ${isActive ? 'bg-orange-400' : currentTheme.colors.primary
                        }`}
                >
                    {isActive ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button
                    onClick={resetTimer}
                    className="p-4 rounded-full bg-slate-200 text-slate-500 hover:bg-slate-300 transition-colors"
                >
                    <RotateCcw size={24} />
                </button>
            </div>
        </div>
    );
};

export default FocusTimer;
