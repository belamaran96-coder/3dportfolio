import React, { useState, useEffect, useRef } from 'react';
import { Send, X, MessageSquare } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWindow = () => {
    const { chatHistory, addMessage, robotState, setRobotState, speak } = useGlobal();
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef(null);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [chatHistory, isOpen]);

    // Listen for last user message to trigger AI if not already processing
    useEffect(() => {
        const lastMsg = chatHistory[chatHistory.length - 1];
        if (lastMsg?.role === 'user' && !isLoading) {
            handleGeminiCall(lastMsg.text);
        }
    }, [chatHistory]);

    const handleGeminiCall = async (prompt) => {
        setIsLoading(true);
        setRobotState('Thinking');

        try {
            const res = await fetch('/api/gemini', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt,
                    context: "You are a friendly, futuristic robot assistant for a portfolio website. Keep answers concise (under 50 words) and helpful. The user is exploring the portfolio."
                })
            });

            const data = await res.json();

            if (data.response) {
                addMessage('robot', data.response);
                speak(data.response);
            } else {
                addMessage('robot', "I'm having trouble connecting to my neural network.");
                setRobotState('Idle');
            }
        } catch (error) {
            console.error(error);
            addMessage('robot', "Error: Connection failed.");
            setRobotState('Idle');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        addMessage('user', input);
        setInput('');
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-24 right-8 z-50 p-3 rounded-full bg-glass-200 border border-glass-300 hover:bg-neon-blue/20 transition-all"
            >
                <MessageSquare size={24} className="text-white" />
            </button>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-40 right-8 z-50 w-80 h-96 glass-panel flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-3 border-b border-glass-200 flex justify-between items-center bg-white/5">
                            <span className="font-bold text-neon-blue">AI Assistant</span>
                            <button onClick={() => setIsOpen(false)}><X size={18} /></button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3" ref={scrollRef}>
                            {chatHistory.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-2 rounded-lg text-sm ${msg.role === 'user'
                                            ? 'bg-neon-blue/20 text-white border border-neon-blue/50'
                                            : 'bg-glass-200 text-gray-200'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="text-xs text-neon-blue animate-pulse">Processing...</div>
                            )}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-3 border-t border-glass-200 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything..."
                                className="flex-1 bg-transparent border border-glass-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-neon-blue"
                            />
                            <button type="submit" className="text-neon-blue hover:text-white">
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatWindow;
