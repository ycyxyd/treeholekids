import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ReflectionLog = () => {
    const { currentTheme } = useTheme();
    const [learned, setLearned] = useState('');
    const [feeling, setFeeling] = useState('');
    const [aiFeedback, setAiFeedback] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = () => {
        if (!learned.trim()) return;

        setIsSubmitting(true);
        // Mock AI Feedback
        setTimeout(() => {
            setAiFeedback("That sounds like a productive session! Learning new things grows your brain just like a muscle. Keep up the great work! 🌟");
            setIsSubmitting(false);
        }, 1500);
    };

    return (
        <div className="glass-panel p-6 rounded-3xl w-full">
            <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-full ${currentTheme.colors.secondary} text-white`}>
                    <BookOpen size={24} />
                </div>
                <h2 className="font-bold text-lg">Learning Log</h2>
            </div>

            {!aiFeedback ? (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1">What did you learn today?</label>
                        <textarea
                            value={learned}
                            onChange={(e) => setLearned(e.target.value)}
                            className="w-full p-3 rounded-xl bg-white/50 outline-none focus:bg-white/80 transition-colors h-24 resize-none"
                            placeholder="I learned about..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1">How do you feel about it?</label>
                        <input
                            type="text"
                            value={feeling}
                            onChange={(e) => setFeeling(e.target.value)}
                            className="w-full p-3 rounded-xl bg-white/50 outline-none focus:bg-white/80 transition-colors"
                            placeholder="Confident, confused, excited..."
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={!learned.trim() || isSubmitting}
                        className={`w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${learned.trim()
                                ? `${currentTheme.colors.primary} shadow-lg active:scale-95`
                                : 'bg-slate-300 cursor-not-allowed'
                            }`}
                    >
                        {isSubmitting ? (
                            <span className="animate-pulse">Thinking...</span>
                        ) : (
                            <>
                                <Sparkles size={18} />
                                Get Feedback
                            </>
                        )}
                    </button>
                </div>
            ) : (
                <div className="bg-white/60 p-4 rounded-2xl animate-in fade-in slide-in-from-bottom-4">
                    <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                        <Sparkles size={16} className="text-yellow-500" />
                        AI Feedback
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{aiFeedback}</p>
                    <button
                        onClick={() => {
                            setLearned('');
                            setFeeling('');
                            setAiFeedback('');
                        }}
                        className="text-sm font-bold text-slate-500 hover:text-slate-800 underline"
                    >
                        Write another entry
                    </button>
                </div>
            )}
        </div>
    );
};

export default ReflectionLog;
