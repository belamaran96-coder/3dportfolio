import React, { useEffect } from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Stars, Text3D, Center } from '@react-three/drei';
import { useGlobal } from '../context/GlobalContext';

const HomeScene = () => {
    return (
        <group>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            {/* Floating Platform */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh position={[0, -2, 0]} receiveShadow>
                    <cylinderGeometry args={[4, 4, 0.2, 64]} />
                    <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
                </mesh>
                <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[4, 4.2, 64]} />
                    <meshBasicMaterial color="#00f3ff" />
                </mesh>
            </Float>

            {/* Holographic Intro Text (Simulated with 3D Text or just simple geometry for now) */}
            {/* Since we don't have a font file loaded for Text3D, we'll use simple shapes or HTML overlay.
          But user asked for 3D visuals. Let's use simple geometric "logo". */}
            <Float speed={4} rotationIntensity={0.5} floatIntensity={1}>
                <mesh position={[-2, 1, -2]}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="#bc13fe" wireframe />
                </mesh>
            </Float>
        </group>
    );
};

const Home = () => {
    const { speak } = useGlobal();

    useEffect(() => {
        // Initial greeting
        const hasVisited = sessionStorage.getItem('visited');
        if (!hasVisited) {
            setTimeout(() => {
                speak("Welcome to the portfolio. I am your holographic assistant. Feel free to ask me anything or use voice commands to navigate.");
                sessionStorage.setItem('visited', 'true');
            }, 1000);
        }
    }, []);

    return (
        <PageLayout
            overlay={
                <div className="flex flex-col items-start space-y-6">
                    <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                        FUTURE<br />READY
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-lg">
                        Full-Stack Developer & Creative Technologist.
                        <br />
                        Explore the intersection of code, design, and AI.
                    </p>
                    <div className="flex gap-4">
                        <button className="px-8 py-3 bg-neon-blue text-black font-bold rounded-full hover:bg-white transition-all shadow-[0_0_20px_rgba(0,243,255,0.5)]">
                            Explore Work
                        </button>
                        <button className="px-8 py-3 border border-neon-purple text-neon-purple font-bold rounded-full hover:bg-neon-purple hover:text-white transition-all">
                            Contact Me
                        </button>
                    </div>
                </div>
            }
        >
            <HomeScene />
        </PageLayout>
    );
};

export default Home;
