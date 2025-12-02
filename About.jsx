import React from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Sparkles } from '@react-three/drei';

const AboutScene = () => {
    return (
        <group>
            <Sparkles count={200} scale={10} size={5} speed={0.4} opacity={0.5} color="#00f3ff" />
            <Sparkles count={100} scale={8} size={8} speed={0.2} opacity={0.3} color="#bc13fe" />

            {/* Central Core */}
            <Float speed={1} rotationIntensity={0.2} floatIntensity={0.2}>
                <mesh>
                    <octahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="white" wireframe />
                </mesh>
            </Float>
        </group>
    );
};

const About = () => {
    return (
        <PageLayout
            overlay={
                <div className="max-w-3xl mx-auto text-center glass-panel p-12">
                    <h2 className="text-4xl font-bold text-white mb-8">About The Creator</h2>
                    <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                        <p>
                            I am a passionate developer and designer obsessed with the future of digital interaction.
                            My work bridges the gap between functional engineering and artistic expression.
                        </p>
                        <p>
                            With a background in both Computer Science and Digital Arts, I strive to create experiences
                            that are not just usable, but memorable. This portfolio is a testament to that vision—a
                            living, breathing space where code meets creativity.
                        </p>
                        <p className="text-neon-blue font-bold">
                            "The best way to predict the future is to invent it."
                        </p>
                    </div>
                </div>
            }
        >
            <AboutScene />
        </PageLayout>
    );
};

export default About;
