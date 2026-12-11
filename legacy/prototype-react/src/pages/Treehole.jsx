import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import ChatBubble from '../components/Chat/ChatBubble';
import WeatherBackground from '../components/Island/WeatherBackground';
import { generateAIResponse } from '../services/ai';

const Treehole = () => {
    const { currentTheme } = useTheme();
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi there! I'm your Treehole companion. How are you feeling today?", isUser: false }
    ]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMessage = { id: Date.now(), text: inputText, isUser: true };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInputText("");
        setIsTyping(true);

        try {
            // Call AI Service
            const responseText = await generateAIResponse(newMessages);
            const aiMessage = { id: Date.now() + 1, text: responseText, isUser: false };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("Failed to get response", error);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="relative h-full flex flex-col">
            <WeatherBackground />

            {/* Header */}
            <div className="glass-panel p-4 m-4 mb-0 rounded-2xl flex items-center gap-3 z-10">
                <div className={`p-2 rounded-full ${currentTheme.colors.secondary} text-white`}>
                    <Bot size={24} />
                </div>
                <div>
                    <h1 className="font-bold text-lg">AI Treehole</h1>
                    <p className="text-xs opacity-70">Always here to listen</p>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 z-10">
                {messages.map((msg) => (
                    <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
                ))}
                {isTyping && (
                    <div className="flex items-center gap-2 text-slate-500 text-sm ml-4">
                        <span className="animate-bounce">●</span>
                        <span className="animate-bounce delay-100">●</span>
                        <span className="animate-bounce delay-200">●</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 pb-24 z-10">
                <div className="glass-panel p-2 rounded-full flex items-center gap-2">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your feelings here..."
                        className="flex-1 bg-transparent px-4 py-2 outline-none placeholder-slate-500"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim() || isTyping}
                        className={`p-3 rounded-full transition-all ${inputText.trim()
                            ? `${currentTheme.colors.primary} text-white shadow-lg`
                            : 'bg-slate-200 text-slate-400'
                            }`}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Treehole;
