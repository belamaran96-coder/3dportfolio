import React from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

const SkillNode = ({ position, color, label }) => {
    return (
        <Float speed={3} rotationIntensity={1} floatIntensity={1}>
            <group position={position}>
                <Sphere args={[0.5, 32, 32]}>
                    <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={0.5} />
                </Sphere>
                {/* Orbit ring */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.8, 0.85, 32]} />
                    <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
                </mesh>
            </group>
        </Float>
    );
};

const SkillsScene = () => {
    return (
        <group>
            <SkillNode position={[-3, 2, -2]} color="#61dafb" label="React" />
            <SkillNode position={[0, 3, -4]} color="#f7df1e" label="JS" />
            <SkillNode position={[3, 1, -2]} color="#38bdf8" label="Tailwind" />
            <SkillNode position={[-2, -1, -1]} color="#000000" label="Three.js" />
            <SkillNode position={[2, -2, -3]} color="#4285f4" label="Gemini" />

            {/* Connecting Lines (Abstract) */}
            <Line points={[[-3, 2, -2], [0, 3, -4], [3, 1, -2], [2, -2, -3], [-2, -1, -1], [-3, 2, -2]]} color="white" transparent opacity={0.1} lineWidth={1} />
        </group>
    );
};

const Skills = () => {
    return (
        <PageLayout
            overlay={
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="glass-panel p-6">
                        <h2 className="text-3xl font-bold text-neon-blue mb-4">Frontend</h2>
                        <div className="flex flex-wrap gap-2">
                            {['React', 'Three.js', 'Tailwind', 'Framer Motion', 'Next.js'].map(skill => (
                                <span key={skill} className="px-3 py-1 rounded-full border border-neon-blue/30 text-neon-blue bg-neon-blue/10">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="glass-panel p-6">
                        <h2 className="text-3xl font-bold text-neon-purple mb-4">Backend & AI</h2>
                        <div className="flex flex-wrap gap-2">
                            {['Node.js', 'Express', 'Python', 'Gemini API', 'TensorFlow'].map(skill => (
                                <span key={skill} className="px-3 py-1 rounded-full border border-neon-purple/30 text-neon-purple bg-neon-purple/10">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            }
        >
            <SkillsScene />
        </PageLayout>
    );
};

export default Skills;
