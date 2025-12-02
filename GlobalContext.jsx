import React, { createContext, useContext, useState, useEffect } from 'react';

const GlobalContext = createContext();

export const useGlobal = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
    const [isListening, setIsListening] = useState(false);
    const [chatHistory, setChatHistory] = useState([
        { role: 'robot', text: "Hello! I'm your holographic assistant. Ask me anything about this portfolio." }
    ]);
    const [robotState, setRobotState] = useState('Idle'); // Idle, Talking, Thinking, Moving
    const [transcript, setTranscript] = useState('');

    const addMessage = (role, text) => {
        setChatHistory(prev => [...prev, { role, text }]);
    };

    const speak = (text) => {
        if (!window.speechSynthesis) return;
        const utterance = new SpeechSynthesisUtterance(text);
        // Try to find a "robotic" or "Google" voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Zira') || v.name.includes('Samantha'));
        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.pitch = 1.1; // Slightly higher for robot
        utterance.rate = 1.0;

        utterance.onstart = () => setRobotState('Talking');
        utterance.onend = () => setRobotState('Idle');

        window.speechSynthesis.speak(utterance);
    };

    return (
        <GlobalContext.Provider value={{
            isListening, setIsListening,
            chatHistory, addMessage,
            robotState, setRobotState,
            transcript, setTranscript,
            speak
        }}>
            {children}
        </GlobalContext.Provider>
    );
};
