import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogIn, User } from 'lucide-react';

const Login = () => {
    const { loginAnonymously, loginWithGoogle } = useAuth();
    const { currentTheme } = useTheme();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleAnonymousLogin = async () => {
        try {
            await loginAnonymously();
            navigate('/');
        } catch (err) {
            setError('Failed to log in anonymously.');
            console.error(err);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            navigate('/');
        } catch (err) {
            setError('Failed to log in with Google.');
            console.error(err);
        }
    };

    return (
        <div className="min-h-full flex flex-col items-center justify-center p-8">
            <div className="glass-panel p-8 rounded-3xl w-full max-w-md flex flex-col items-center">
                <h1 className="text-3xl font-bold mb-2 text-slate-800">Welcome Back</h1>
                <p className="text-slate-500 mb-8">Sign in to save your progress</p>

                {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

                <button
                    onClick={handleAnonymousLogin}
                    className={`w-full py-3 rounded-xl font-bold text-white mb-4 flex items-center justify-center gap-2 transition-transform active:scale-95 ${currentTheme.colors.primary}`}
                >
                    <User size={20} />
                    Continue as Guest
                </button>

                <button
                    onClick={handleGoogleLogin}
                    className="w-full py-3 rounded-xl font-bold bg-white border border-slate-200 text-slate-700 flex items-center justify-center gap-2 transition-transform active:scale-95 hover:bg-slate-50"
                >
                    <LogIn size={20} />
                    Sign in with Google
                </button>
            </div>
        </div>
    );
};

export default Login;
