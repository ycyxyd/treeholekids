import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import GrowthTree from '../components/Diary/GrowthTree';
import WeatherBackground from '../components/Island/WeatherBackground';
import { Save } from 'lucide-react';

const MOODS = [
    { emoji: '😊', label: 'Happy', color: 'bg-yellow-200' },
    { emoji: '😐', label: 'Neutral', color: 'bg-slate-200' },
    { emoji: '😢', label: 'Sad', color: 'bg-blue-200' },
    { emoji: '😡', label: 'Angry', color: 'bg-red-200' },
    { emoji: '😴', label: 'Tired', color: 'bg-purple-200' },
];

const Diary = () => {
    const { currentTheme } = useTheme();
    const { currentUser } = useAuth();
    const [selectedMood, setSelectedMood] = useState(null);
    const [note, setNote] = useState('');
    const [entries, setEntries] = useState([]);
    const [treeLevel, setTreeLevel] = useState(0);

    useEffect(() => {
        if (!currentUser) return;

        const q = query(
            collection(db, "mood_logs"),
            where("userId", "==", currentUser.uid),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const loadedEntries = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setEntries(loadedEntries);

            // Calculate tree level based on entries count
            const level = Math.min(Math.floor(loadedEntries.length / 2), 3);
            setTreeLevel(level);
        }, (error) => {
            console.log("Firestore access failed (expected if no keys):", error);
            // Fallback to local state if Firestore fails
        });

        return () => unsubscribe();
    }, [currentUser]);

    const handleSave = async () => {
        if (!selectedMood) return;

        const newEntry = {
            mood: selectedMood,
            note,
            date: new Date().toLocaleDateString(),
            createdAt: new Date(),
            userId: currentUser ? currentUser.uid : 'anonymous'
        };

        try {
            if (currentUser) {
                await addDoc(collection(db, "mood_logs"), newEntry);
            } else {
                // Local fallback
                setEntries([newEntry, ...entries]);
                if ((entries.length + 1) % 2 === 0) {
                    setTreeLevel(prev => Math.min(prev + 1, 3));
                }
            }
        } catch (error) {
            console.error("Error adding document: ", error);
            // Local fallback on error
            setEntries([newEntry, ...entries]);
        }

        setSelectedMood(null);
        setNote('');
    };

    return (
        <div className="relative min-h-full p-8 pt-12 pb-32 flex flex-col items-center">
            <WeatherBackground />

            <h1 className="text-3xl font-bold mb-6 text-center drop-shadow-sm">Mood Diary</h1>

            <div className="w-full max-w-md mb-8 flex flex-col items-center">
                <div className="glass-panel p-6 rounded-3xl w-full mb-6">
                    <h2 className="text-lg font-semibold mb-4 text-center">How are you feeling?</h2>
                    <div className="flex justify-between gap-2 mb-6">
                        {MOODS.map((mood) => (
                            <button
                                key={mood.label}
                                onClick={() => setSelectedMood(mood)}
                                className={`flex flex-col items-center p-2 rounded-xl transition-all ${selectedMood?.label === mood.label
                                        ? `${mood.color} scale-110 shadow-md`
                                        : 'hover:bg-white/50'
                                    }`}
                            >
                                <span className="text-3xl mb-1">{mood.emoji}</span>
                                <span className="text-xs font-medium">{mood.label}</span>
                            </button>
                        ))}
                    </div>

                    <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Write a small note..."
                        className="w-full p-3 rounded-xl bg-white/50 outline-none focus:bg-white/80 transition-colors mb-4 resize-none h-24"
                    />

                    <button
                        onClick={handleSave}
                        disabled={!selectedMood}
                        className={`w-full py-3 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${selectedMood
                                ? `${currentTheme.colors.primary} shadow-lg active:scale-95`
                                : 'bg-slate-300 cursor-not-allowed'
                            }`}
                    >
                        <Save size={20} />
                        Save Entry
                    </button>
                </div>

                <div className="glass-panel p-6 rounded-3xl w-full flex items-center justify-between mb-6">
                    <div>
                        <h3 className="font-bold text-lg">Growth Tree</h3>
                        <p className="text-xs opacity-70">Keep logging to grow!</p>
                    </div>
                    <GrowthTree level={treeLevel} />
                </div>

                <div className="w-full">
                    <h3 className="font-bold text-lg mb-4 ml-2">Recent Entries</h3>
                    {entries.length === 0 ? (
                        <p className="text-center opacity-50 py-8">No entries yet. Start today!</p>
                    ) : (
                        <div className="space-y-3">
                            {entries.map((entry, index) => (
                                <div key={entry.id || index} className="glass-panel p-4 rounded-2xl flex items-center gap-4">
                                    <div className={`text-2xl p-2 rounded-full ${entry.mood.color}`}>
                                        {entry.mood.emoji}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <span className="font-bold text-sm">{entry.mood.label}</span>
                                            <span className="text-xs opacity-50">{entry.date}</span>
                                        </div>
                                        {entry.note && <p className="text-sm opacity-80">{entry.note}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Diary;
