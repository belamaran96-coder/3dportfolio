import React from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Torus } from '@react-three/drei';

const TimelineScene = () => {
    return (
        <group>
            {/* Abstract Time Tunnel */}
            {[0, 1, 2, 3, 4].map((i) => (
                <Float key={i} speed={1} rotationIntensity={0.5} floatIntensity={0.5} position={[0, 0, -i * 5]}>
                    <Torus args={[3 + i, 0.1, 16, 100]} rotation={[0, 0, i]}>
                        <meshStandardMaterial color={i % 2 === 0 ? "#00f3ff" : "#bc13fe"} emissive={i % 2 === 0 ? "#00f3ff" : "#bc13fe"} emissiveIntensity={0.5} />
                    </Torus>
                </Float>
            ))}
        </group>
    );
};

const Timeline = () => {
    return (
        <PageLayout
            overlay={
                <div className="w-full max-w-4xl mx-auto glass-panel p-8 mt-20">
                    <h2 className="text-4xl font-bold text-center text-white mb-12">Journey Timeline</h2>
                    <div className="relative border-l-2 border-white/20 ml-4 space-y-12">

                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" />
                            <span className="text-neon-blue font-mono text-sm">2023</span>
                            <h3 className="text-xl font-bold text-white">Launched AI Portfolio</h3>
                            <p className="text-gray-400">Integrated Gemini and 3D visuals.</p>
                        </div>

                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-neon-purple shadow-[0_0_10px_#bc13fe]" />
                            <span className="text-neon-purple font-mono text-sm">2021</span>
                            <h3 className="text-xl font-bold text-white">First Major Project</h3>
                            <p className="text-gray-400">Deployed full-stack SaaS application.</p>
                        </div>

                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-white shadow-[0_0_10px_white]" />
                            <span className="text-gray-400 font-mono text-sm">2018</span>
                            <h3 className="text-xl font-bold text-white">Started Coding</h3>
                            <p className="text-gray-400">Hello World in Python.</p>
                        </div>

                    </div>
                </div>
            }
        >
            <TimelineScene />
        </PageLayout>
    );
};

export default Timeline;
