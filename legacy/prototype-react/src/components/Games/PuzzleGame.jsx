import React, { useState, useEffect } from 'react';
import { Puzzle, Check, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const EMOTIONS = [
    { emoji: '😊', name: 'Happy' },
    { emoji: '😢', name: 'Sad' },
    { emoji: '😡', name: 'Angry' },
    { emoji: '😨', name: 'Scared' },
];

const PuzzleGame = () => {
    const { currentTheme } = useTheme();
    const [target, setTarget] = useState(EMOTIONS[0]);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState(null); // 'correct' or 'wrong'

    const generateRound = () => {
        const newTarget = EMOTIONS[Math.floor(Math.random() * EMOTIONS.length)];
        setTarget(newTarget);

        // Shuffle options
        const shuffled = [...EMOTIONS].sort(() => Math.random() - 0.5);
        setOptions(shuffled);
        setFeedback(null);
    };

    useEffect(() => {
        generateRound();
    }, []);

    const handleGuess = (emotion) => {
        if (emotion.name === target.name) {
            setScore(score + 1);
            setFeedback('correct');
            setTimeout(generateRound, 1000);
        } else {
            setFeedback('wrong');
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    return (
        <div className="glass-panel p-6 rounded-3xl w-full flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-6">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${currentTheme.colors.secondary} text-white`}>
                        <Puzzle size={24} />
                    </div>
                    <h2 className="font-bold text-lg">Emotion Match</h2>
                </div>
                <div className="bg-white/50 px-3 py-1 rounded-full text-sm font-bold text-slate-600">
                    Score: {score}
                </div>
            </div>

            <div className="mb-8 text-center">
                <p className="text-slate-500 mb-2">Find the matching emotion:</p>
                <div className="text-6xl animate-bounce">{target.emoji}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {options.map((opt) => (
                    <button
                        key={opt.name}
                        onClick={() => handleGuess(opt)}
                        className={`p-4 rounded-xl font-bold transition-all active:scale-95 ${feedback === 'correct' && opt.name === target.name
                                ? 'bg-green-100 text-green-600 ring-2 ring-green-400'
                                : feedback === 'wrong' && opt.name !== target.name // Simple wrong feedback
                                    ? 'bg-red-50 text-red-400'
                                    : 'bg-white/50 hover:bg-white text-slate-700'
                            }`}
                    >
                        {opt.name}
                    </button>
                ))}
            </div>

            {feedback === 'correct' && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-3xl">
                    <div className="bg-green-500 text-white p-4 rounded-full shadow-lg animate-in zoom-in">
                        <Check size={48} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PuzzleGame;
