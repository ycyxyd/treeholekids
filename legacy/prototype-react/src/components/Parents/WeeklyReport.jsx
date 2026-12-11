import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Download, FileText } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useTheme } from '../../context/ThemeContext';

const MOCK_DATA = [
    { day: 'Mon', mood: 3 },
    { day: 'Tue', mood: 4 },
    { day: 'Wed', mood: 2 },
    { day: 'Thu', mood: 5 },
    { day: 'Fri', mood: 4 },
    { day: 'Sat', mood: 5 },
    { day: 'Sun', mood: 4 },
];

const WeeklyReport = () => {
    const { currentTheme } = useTheme();
    const [data, setData] = useState(MOCK_DATA);
    const [summary, setSummary] = useState("Loading AI analysis...");

    useEffect(() => {
        // Simulate AI Summary Generation
        setTimeout(() => {
            setSummary("This week, the child showed a generally positive trend. There was a slight dip on Wednesday, possibly due to mid-week fatigue, but they recovered strongly by the weekend. They engaged well with the Breathing Game.");
        }, 1500);
    }, []);

    const handleExportPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("MindBreak - Weekly Parent Report", 20, 20);

        doc.setFontSize(12);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 30);

        doc.setFontSize(14);
        doc.text("Mood Trend Summary", 20, 45);
        doc.setFontSize(10);
        const splitSummary = doc.splitTextToSize(summary, 170);
        doc.text(splitSummary, 20, 55);

        doc.text("Detailed mood logs are available in the app.", 20, 80);

        doc.save("MindBreak_Report.pdf");
    };

    return (
        <div className="glass-panel p-6 rounded-3xl w-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${currentTheme.colors.secondary} text-white`}>
                        <FileText size={24} />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg">Weekly Insights</h2>
                        <p className="text-xs opacity-70">AI-powered analysis</p>
                    </div>
                </div>
                <button
                    onClick={handleExportPDF}
                    className="p-2 hover:bg-black/5 rounded-full transition-colors"
                    title="Export PDF"
                >
                    <Download size={20} />
                </button>
            </div>

            <div className="h-48 w-full mb-6">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                        <XAxis dataKey="day" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis hide domain={[0, 6]} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="mood"
                            stroke={currentTheme.colors.primary.replace('bg-', 'text-').replace('500', '500')} // Hacky color mapping
                            strokeWidth={3}
                            dot={{ r: 4, fill: 'white', strokeWidth: 2 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white/50 p-4 rounded-2xl">
                <h3 className="font-bold text-sm mb-2">AI Summary</h3>
                <p className="text-sm opacity-80 leading-relaxed">{summary}</p>
            </div>
        </div>
    );
};

export default WeeklyReport;
