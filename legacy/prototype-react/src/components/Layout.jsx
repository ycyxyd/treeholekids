import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageCircle, Gamepad2, Book, Users, GraduationCap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout = ({ children }) => {
    const { currentTheme } = useTheme();
    const location = useLocation();

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/treehole', icon: MessageCircle, label: 'Treehole' },
        { path: '/learning', icon: GraduationCap, label: 'Learn' },
        { path: '/games', icon: Gamepad2, label: 'Games' },
        { path: '/diary', icon: Book, label: 'Diary' },
        { path: '/parents', icon: Users, label: 'Parents' },
    ];

    return (
        <div className={`min-h-screen transition-colors duration-500 ${currentTheme.colors.background} text-slate-800 font-sans overflow-hidden`}>
            <div className="h-full overflow-y-auto pb-20">
                {children}
            </div>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-white/20 p-2 px-6 flex justify-between items-center z-50 pb-6">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${isActive ? 'text-slate-800 -translate-y-2' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            <div className={`p-2 rounded-full transition-all ${isActive ? `${currentTheme.colors.primary} text-white shadow-lg shadow-blue-200` : 'bg-transparent'
                                }`}>
                                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            </div>
                            <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default Layout;
