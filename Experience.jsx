import React from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Cylinder } from '@react-three/drei';

const ExperienceScene = () => {
    return (
        <group position={[0, -2, 0]}>
            {/* Pillars representing career growth */}
            <Float speed={1} rotationIntensity={0} floatIntensity={0.2}>
                <Cylinder args={[0.5, 0.5, 4, 32]} position={[-3, 2, -2]}>
                    <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
                </Cylinder>
                <Cylinder args={[0.6, 0.6, 6, 32]} position={[0, 3, -4]}>
                    <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
                </Cylinder>
                <Cylinder args={[0.5, 0.5, 5, 32]} position={[3, 2.5, -2]}>
                    <meshStandardMaterial color="#333" metalness={0.9} roughness={0.1} />
                </Cylinder>
            </Float>

            {/* Glowing rings on pillars */}
            <mesh position={[-3, 3, -2]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.6, 0.05, 16, 32]} />
                <meshBasicMaterial color="#00f3ff" />
            </mesh>
            <mesh position={[0, 5, -4]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.7, 0.05, 16, 32]} />
                <meshBasicMaterial color="#bc13fe" />
            </mesh>
            <mesh position={[3, 4, -2]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.6, 0.05, 16, 32]} />
                <meshBasicMaterial color="#ff0055" />
            </mesh>
        </group>
    );
};

const Experience = () => {
    return (
        <PageLayout
            overlay={
                <div className="flex flex-col gap-6 ml-auto w-full md:w-1/2 glass-panel p-8 max-h-[80vh] overflow-y-auto">
                    <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>

                    <div className="space-y-8">
                        <div className="group">
                            <h3 className="text-2xl font-bold text-neon-blue group-hover:text-white transition-colors">Senior Developer</h3>
                            <p className="text-sm text-gray-400">Tech Corp • 2022 - Present</p>
                            <p className="mt-2 text-gray-300">Leading the frontend team in building immersive web experiences. Implemented AI-driven features.</p>
                        </div>

                        <div className="group">
                            <h3 className="text-2xl font-bold text-neon-purple group-hover:text-white transition-colors">Full Stack Engineer</h3>
                            <p className="text-sm text-gray-400">Startup Inc • 2020 - 2022</p>
                            <p className="mt-2 text-gray-300">Developed scalable backend services and responsive UI. Integrated payment gateways and real-time chat.</p>
                        </div>

                        <div className="group">
                            <h3 className="text-2xl font-bold text-neon-pink group-hover:text-white transition-colors">Junior Designer</h3>
                            <p className="text-sm text-gray-400">Creative Studio • 2018 - 2020</p>
                            <p className="mt-2 text-gray-300">Designed UI/UX for mobile apps and websites. Created 3D assets for marketing campaigns.</p>
                        </div>
                    </div>
                </div>
            }
        >
            <ExperienceScene />
        </PageLayout>
    );
};

export default Experience;
