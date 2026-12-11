import React, { useState } from 'react';
import { Palette, RefreshCw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const COLORS = [
    { color: 'bg-red-400', name: 'Angry' },
    { color: 'bg-blue-400', name: 'Sad' },
    { color: 'bg-yellow-400', name: 'Happy' },
    { color: 'bg-green-400', name: 'Calm' },
    { color: 'bg-purple-400', name: 'Anxious' },
    { color: 'bg-pink-400', name: 'Love' },
];

const ColorGame = () => {
    const { currentTheme } = useTheme();
    const [grid, setGrid] = useState(Array(16).fill('bg-white'));
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);

    const handlePaint = (index) => {
        const newGrid = [...grid];
        newGrid[index] = selectedColor.color;
        setGrid(newGrid);
    };

    const resetGrid = () => setGrid(Array(16).fill('bg-white'));

    return (
        <div className="glass-panel p-6 rounded-3xl w-full flex flex-col items-center">
            <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-full ${currentTheme.colors.secondary} text-white`}>
                    <Palette size={24} />
                </div>
                <h2 className="font-bold text-lg">Mood Painter</h2>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto w-full pb-2">
                {COLORS.map((c) => (
                    <button
                        key={c.name}
                        onClick={() => setSelectedColor(c)}
                        className={`w-10 h-10 rounded-full shrink-0 transition-transform ${c.color} ${selectedColor.name === c.name ? 'scale-125 ring-2 ring-offset-2 ring-slate-300' : ''
                            }`}
                        title={c.name}
                    />
                ))}
            </div>

            <div className="grid grid-cols-4 gap-2 mb-6 bg-slate-100 p-2 rounded-xl">
                {grid.map((color, i) => (
                    <button
                        key={i}
                        onClick={() => handlePaint(i)}
                        className={`w-12 h-12 rounded-lg transition-colors ${color} shadow-sm hover:opacity-80`}
                    />
                ))}
            </div>

            <button
                onClick={resetGrid}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-bold"
            >
                <RefreshCw size={16} />
                Clear Canvas
            </button>
        </div>
    );
};

export default ColorGame;
