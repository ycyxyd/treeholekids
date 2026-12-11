import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const ChatBubble = ({ message, isUser }) => {
    const { currentTheme } = useTheme();

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            <div
                className={`max-w-[80%] p-4 rounded-2xl text-sm md:text-base shadow-sm ${isUser
                        ? `${currentTheme.colors.primary} text-white rounded-br-none`
                        : 'bg-white text-slate-800 rounded-bl-none'
                    }`}
            >
                {message}
            </div>
        </motion.div>
    );
};

export default ChatBubble;
