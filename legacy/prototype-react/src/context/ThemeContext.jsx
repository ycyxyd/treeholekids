import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const themes = {
    cartoon: {
        id: 'cartoon',
        name: 'Cartoon',
        colors: {
            background: 'bg-gradient-to-br from-sky-100 via-pink-100 to-yellow-100',
            text: 'text-slate-800',
            primary: 'bg-sky-400',
            secondary: 'bg-pink-400',
            accent: 'bg-yellow-400',
        }
    },
    healing: {
        id: 'healing',
        name: 'Healing',
        colors: {
            background: 'bg-gradient-to-br from-green-50 via-teal-50 to-emerald-50',
            text: 'text-teal-900',
            primary: 'bg-teal-400',
            secondary: 'bg-emerald-400',
            accent: 'bg-green-400',
        }
    },
    starry: {
        id: 'starry',
        name: 'Starry',
        colors: {
            background: 'bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900',
            text: 'text-indigo-50',
            primary: 'bg-indigo-500',
            secondary: 'bg-purple-500',
            accent: 'bg-amber-300',
        }
    }
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState(themes.cartoon);

    const changeTheme = (themeId) => {
        if (themes[themeId]) {
            setCurrentTheme(themes[themeId]);
        }
    };

    return (
        <ThemeContext.Provider value={{ currentTheme, changeTheme, themes }}>
            <div className={`min-h-screen transition-colors duration-500 ${currentTheme.colors.background} ${currentTheme.colors.text}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
