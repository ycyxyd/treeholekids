import React from 'react';
import { useTheme } from '../context/ThemeContext';
import WeatherBackground from '../components/Island/WeatherBackground';
import FocusTimer from '../components/Learning/FocusTimer';
import ReflectionLog from '../components/Learning/ReflectionLog';

const Learning = () => {
    const { currentTheme } = useTheme();

    return (
        <div className="relative min-h-full p-8 pt-12 pb-32 flex flex-col items-center">
            <WeatherBackground />

            <h1 className="text-3xl font-bold mb-6 text-center drop-shadow-sm">Learning Space</h1>

            <div className="w-full max-w-md space-y-8">
                <section>
                    <h2 className="text-xl font-bold mb-4 text-white drop-shadow-md">Focus Time</h2>
                    <FocusTimer />
                </section>

                <section>
                    <h2 className="text-xl font-bold mb-4 text-white drop-shadow-md">Reflection</h2>
                    <ReflectionLog />
                </section>
            </div>
        </div>
    );
};

export default Learning;
