import React, { useEffect, useRef } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';

const VoiceControls = () => {
    const { isListening, setIsListening, setTranscript, addMessage, speak } = useGlobal();
    const recognitionRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                const text = event.results[0][0].transcript;
                setTranscript(text);
                handleCommand(text);
                setIsListening(false);
            };

            recognitionRef.current.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        }
    }, []);

    const handleCommand = (text) => {
        const lowerText = text.toLowerCase();
        addMessage('user', text);

        // Navigation Commands
        if (lowerText.includes('go to') || lowerText.includes('open') || lowerText.includes('show')) {
            if (lowerText.includes('home')) navigate('/');
            else if (lowerText.includes('education')) navigate('/education');
            else if (lowerText.includes('skills')) navigate('/skills');
            else if (lowerText.includes('projects')) navigate('/projects');
            else if (lowerText.includes('experience')) navigate('/experience');
            else if (lowerText.includes('timeline')) navigate('/timeline');
            else if (lowerText.includes('contact')) navigate('/contact');
            else if (lowerText.includes('about')) navigate('/about');

            speak(`Navigating to ${lowerText.split(' ').pop()}.`);
        } else {
            // Send to Gemini
            // This will be handled by the ChatWindow effect or we can call it here.
            // For simplicity, let's trigger a custom event or just let ChatWindow listen to 'user' messages?
            // Better: expose a function to call Gemini.
            // For now, we'll just add it to history and let ChatWindow pick it up if we want, 
            // but actually ChatWindow handles the API call. 
            // Let's dispatch a custom event or use a shared function.
            // We will implement the API call in ChatWindow for now to keep logic centralized there, 
            // or better, move API logic to context.
            // Let's keep it simple: Voice just adds user message. ChatWindow observes chatHistory? 
            // No, that causes loops.
            // We'll add a "processAI" flag or function in context.
        }
    };

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    return (
        <button
            onClick={toggleListening}
            className={`fixed bottom-8 right-8 z-50 p-4 rounded-full transition-all duration-300 ${isListening
                    ? 'bg-red-500 shadow-[0_0_20px_rgba(255,0,0,0.5)] animate-pulse'
                    : 'bg-neon-blue/20 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black'
                }`}
        >
            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
    );
};

export default VoiceControls;
