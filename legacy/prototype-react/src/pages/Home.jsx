import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import WeatherBackground from '../components/Island/WeatherBackground';
import { MessageCircle, Gamepad2, BookHeart } from 'lucide-react';

const IslandZone = ({ to, icon: Icon, label, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
        >
            <Link to={to} className="block group">
                <div className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center aspect-square transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                    <div className="p-4 rounded-full bg-white/40 mb-3 group-hover:bg-white/60 transition-colors">
                        <Icon size={32} className="text-slate-700" />
                    </div>
                    <span className="font-bold text-slate-800">{label}</span>
                </div>
            </Link>
        </motion.div>
    );
};

const Home = () => {
    const { currentTheme, changeTheme, themes } = useTheme();

    return (
        <div className="relative min-h-full p-8 pt-12 pb-32 flex flex-col items-center overflow-hidden">
            <WeatherBackground />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md flex flex-col items-center"
            >
                <h1 className="text-4xl font-bold mb-2 text-center drop-shadow-sm text-slate-800">MindBreak</h1>
                <p className="text-slate-600 mb-8 text-center font-medium">Your safe emotional garden</p>

                <div className="glass-panel p-4 rounded-2xl w-full mb-8 flex justify-between items-center">
                    <span className="font-medium text-sm ml-2">Current Mood:</span>
                    <div className="flex gap-2">
                        {Object.values(themes).map((theme) => (
                            <button
                                key={theme.id}
                                onClick={() => changeTheme(theme.id)}
                                className={`w-8 h-8 rounded-full border-2 transition-all ${currentTheme.id === theme.id
                                        ? 'border-slate-600 scale-110'
                                        : 'border-transparent hover:scale-105'
                                    }`}
                                style={{ background: theme.colors.primary.replace('bg-', '') }} // This is a hack, better to have hex codes in theme
                                title={theme.name}
                            >
                                <div className={`w-full h-full rounded-full ${theme.colors.primary}`}></div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                    <IslandZone to="/treehole" icon={MessageCircle} label="Treehole" delay={0.1} />
                    <IslandZone to="/games" icon={Gamepad2} label="Game Hall" delay={0.2} />
                    <IslandZone to="/diary" icon={BookHeart} label="Mood Diary" delay={0.3} />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="col-span-2"
                    >
                        <div className="glass-panel p-6 rounded-3xl flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg">Daily Quote</h3>
                                <p className="text-sm opacity-80 italic">"Every cloud has a silver lining."</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;
