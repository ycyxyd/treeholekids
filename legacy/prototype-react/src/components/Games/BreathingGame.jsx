import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const BreathingGame = ({ onExit }) => {
    const { currentTheme } = useTheme();
    const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const cycle = async () => {
            setPhase('Inhale');
            await new Promise(r => setTimeout(r, 4000));
            setPhase('Hold');
            await new Promise(r => setTimeout(r, 2000));
            setPhase('Exhale');
            await new Promise(r => setTimeout(r, 4000));
        };

        const interval = setInterval(cycle, 10000);
        cycle();

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-50 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-8">
            <button
                onClick={onExit}
                className="absolute top-8 right-8 p-2 rounded-full bg-slate-100 hover:bg-slate-200"
            >
                ✕
            </button>

            <h2 className="text-3xl font-bold mb-12 text-slate-800">{phase}</h2>

            <div className="relative flex items-center justify-center">
                <motion.div
                    animate={{
                        scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : 1.5,
                        opacity: phase === 'Hold' ? 0.8 : 1,
                    }}
                    transition={{
                        duration: phase === 'Hold' ? 0 : 4,
                        ease: "easeInOut"
                    }}
                    className={`w-48 h-48 rounded-full ${currentTheme.colors.primary} opacity-80 blur-xl absolute`}
                />
                <motion.div
                    animate={{
                        scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : 1.5,
                    }}
                    transition={{
                        duration: phase === 'Hold' ? 0 : 4,
                        ease: "easeInOut"
                    }}
                    className={`w-48 h-48 rounded-full ${currentTheme.colors.secondary} flex items-center justify-center shadow-xl z-10`}
                >
                    <span className="text-white text-lg font-medium">
                        {phase === 'Inhale' ? 'Breathe In' : phase === 'Exhale' ? 'Breathe Out' : 'Hold'}
                    </span>
                </motion.div>
            </div>

            <p className="mt-16 text-slate-500 text-center max-w-xs">
                Focus on your breath. Let your worries float away.
            </p>
        </div>
    );
};

export default BreathingGame;
