import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { Cloud, Moon, Sun, Star } from 'lucide-react';

const WeatherBackground = () => {
    const { currentTheme } = useTheme();

    const renderElements = () => {
        switch (currentTheme.id) {
            case 'cartoon':
                return (
                    <>
                        <motion.div
                            initial={{ x: -100, y: 50 }}
                            animate={{ x: '100vw' }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute top-10 opacity-80 text-white"
                        >
                            <Cloud size={64} fill="white" />
                        </motion.div>
                        <motion.div
                            initial={{ x: -200, y: 150 }}
                            animate={{ x: '100vw' }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
                            className="absolute top-32 opacity-60 text-white"
                        >
                            <Cloud size={48} fill="white" />
                        </motion.div>
                        <div className="absolute top-10 right-10 text-yellow-300 animate-spin-slow">
                            <Sun size={80} fill="currentColor" />
                        </div>
                    </>
                );
            case 'healing':
                return (
                    <>
                        {/* Gentle floating particles */}
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute rounded-full bg-white/30"
                                style={{
                                    width: Math.random() * 50 + 20,
                                    height: Math.random() * 50 + 20,
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                }}
                                animate={{
                                    y: [0, -20, 0],
                                    opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{
                                    duration: Math.random() * 3 + 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                        ))}
                    </>
                );
            case 'starry':
                return (
                    <>
                        <div className="absolute top-10 right-10 text-yellow-100">
                            <Moon size={60} fill="currentColor" />
                        </div>
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute text-yellow-100"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 50}%`,
                                }}
                                animate={{
                                    opacity: [0.2, 1, 0.2],
                                    scale: [0.8, 1.2, 0.8],
                                }}
                                transition={{
                                    duration: Math.random() * 2 + 1,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                <Star size={Math.random() * 10 + 5} fill="currentColor" />
                            </motion.div>
                        ))}
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            {renderElements()}
        </div>
    );
};

export default WeatherBackground;
