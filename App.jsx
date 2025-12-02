import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Loader } from '@react-three/drei';
import { GlobalProvider } from './context/GlobalContext';

// Components
import Navbar from './components/Navbar';
import ChatWindow from './components/ChatWindow';
import VoiceControls from './components/VoiceControls';

// Pages
import Home from './routes/Home';
import Education from './routes/Education';
import Skills from './routes/Skills';
import Projects from './routes/Projects';
import Experience from './routes/Experience';
import Timeline from './routes/Timeline';
import Contact from './routes/Contact';
import About from './routes/About';

function App() {
    return (
        <GlobalProvider>
            <Router>
                <div className="relative w-full h-screen bg-black">
                    {/* Global UI */}
                    <Navbar />
                    <VoiceControls />
                    <ChatWindow />

                    {/* Page Content (Each page handles its own Canvas) */}
                    <div className="relative w-full h-full">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/education" element={<Education />} />
                            <Route path="/skills" element={<Skills />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/experience" element={<Experience />} />
                            <Route path="/timeline" element={<Timeline />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/about" element={<About />} />
                        </Routes>
                    </div>

                    <Loader />
                </div>
            </Router>
        </GlobalProvider>
    );
}

export default App;
