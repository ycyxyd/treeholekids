import React, { useState } from 'react';
import { Wind, Puzzle, Music, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import WeatherBackground from '../components/Island/WeatherBackground';
import BreathingGame from '../components/Games/BreathingGame';
import ColorGame from '../components/Games/ColorGame';
import PuzzleGame from '../components/Games/PuzzleGame';

const GameHall = () => {
    const { currentTheme } = useTheme();
    const [activeGame, setActiveGame] = useState(null);

    const games = [
        { id: 'breathing', title: 'Breathing Space', icon: Wind, color: 'bg-blue-400', component: BreathingGame },
        { id: 'color', title: 'Mood Painter', icon: Palette, color: 'bg-pink-400', component: ColorGame },
        { id: 'puzzle', title: 'Emotion Match', icon: Puzzle, color: 'bg-yellow-400', component: PuzzleGame },
        { id: 'sound', title: 'Sound Bath', icon: Music, color: 'bg-purple-400', component: () => <div className="p-8 text-center">Coming Soon!</div> },
    ];

    return (
        <div className="relative min-h-full p-8 pt-12 pb-32 flex flex-col items-center">
            <WeatherBackground />

            <h1 className="text-3xl font-bold mb-6 text-center drop-shadow-sm">Mind Game Hall</h1>

            <div className="w-full max-w-md">
                {!activeGame ? (
                    <div className="grid grid-cols-2 gap-4">
                        {games.map((game) => (
                            <button
                                key={game.id}
                                onClick={() => setActiveGame(game.id)}
                                className="glass-panel p-6 rounded-3xl flex flex-col items-center gap-3 transition-transform hover:scale-105 active:scale-95"
                            >
                                <div className={`p-4 rounded-full ${game.color} text-white shadow-lg`}>
                                    <game.icon size={32} />
                                </div>
                                <span className="font-bold text-slate-700">{game.title}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-8">
                        <button
                            onClick={() => setActiveGame(null)}
                            className="mb-4 text-sm font-bold text-white bg-black/20 px-4 py-2 rounded-full hover:bg-black/30 transition-colors"
                        >
                            ← Back to Games
                        </button>
                        {games.find(g => g.id === activeGame)?.component({})}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GameHall;
