import React from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Box } from '@react-three/drei';

const EducationScene = () => {
    return (
        <group position={[-2, -1, 0]}>
            {/* Stack of "Books" / Cubes */}
            {[0, 1, 2].map((i) => (
                <Float key={i} speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={[0, i * 1.2, 0]}>
                    <Box args={[3, 0.4, 2]}>
                        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
                    </Box>
                    <Box args={[3.1, 0.1, 2.1]} position={[0, 0, 0]}>
                        <meshStandardMaterial color={i === 0 ? "#00f3ff" : i === 1 ? "#bc13fe" : "#ff0055"} emissive={i === 0 ? "#00f3ff" : i === 1 ? "#bc13fe" : "#ff0055"} emissiveIntensity={2} />
                    </Box>
                </Float>
            ))}
        </group>
    );
};

const Education = () => {
    return (
        <PageLayout
            overlay={
                <div className="ml-auto w-full md:w-1/2 glass-panel p-8">
                    <h2 className="text-4xl font-bold text-neon-blue mb-6">Education</h2>
                    <div className="space-y-8">
                        <div className="relative pl-6 border-l-2 border-neon-purple">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-neon-purple shadow-[0_0_10px_#bc13fe]" />
                            <h3 className="text-2xl font-bold text-white">Master of Computer Science</h3>
                            <p className="text-neon-purple">Tech University • 2020 - 2022</p>
                            <p className="text-gray-400 mt-2">Specialized in Artificial Intelligence and Human-Computer Interaction. Thesis on Neural Rendering.</p>
                        </div>
                        <div className="relative pl-6 border-l-2 border-neon-blue">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" />
                            <h3 className="text-2xl font-bold text-white">Bachelor of Design</h3>
                            <p className="text-neon-blue">Creative Institute • 2016 - 2020</p>
                            <p className="text-gray-400 mt-2">Focus on Interactive Media and 3D Graphics. Graduated with Honors.</p>
                        </div>
                    </div>
                </div>
            }
        >
            <EducationScene />
        </PageLayout>
    );
};

export default Education;
