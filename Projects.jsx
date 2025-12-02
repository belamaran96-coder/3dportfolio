import React, { useState } from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Text, Image, useCursor } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AnimatePresence, motion } from 'framer-motion';

const ProjectCard = ({ position, rotation, title, image, onClick }) => {
    const [hovered, setHover] = useState(false);
    useCursor(hovered);

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <group
                position={position}
                rotation={rotation}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                onClick={onClick}
            >
                {/* Glass Panel */}
                <mesh>
                    <boxGeometry args={[3, 2, 0.1]} />
                    <meshPhysicalMaterial
                        color={hovered ? "#00f3ff" : "white"}
                        transmission={0.9}
                        opacity={0.5}
                        transparent
                        roughness={0}
                        thickness={1}
                    />
                </mesh>

                {/* Border */}
                <mesh position={[0, 0, 0.06]}>
                    <ringGeometry args={[1.4, 1.45, 4]} />
                    <meshBasicMaterial color="#00f3ff" />
                </mesh>

                {/* Text */}
                <Text position={[0, 0, 0.1]} fontSize={0.2} color="black" anchorX="center" anchorY="middle">
                    {title}
                </Text>
            </group>
        </Float>
    );
};

const ProjectsScene = ({ onSelect }) => {
    return (
        <group>
            <ProjectCard
                position={[-3, 0, 0]}
                rotation={[0, 0.5, 0]}
                title="Project Alpha"
                onClick={() => onSelect({ title: "Project Alpha", desc: "A revolutionary AI platform." })}
            />
            <ProjectCard
                position={[0, 0, 1]}
                rotation={[0, 0, 0]}
                title="Project Beta"
                onClick={() => onSelect({ title: "Project Beta", desc: "Next-gen e-commerce solution." })}
            />
            <ProjectCard
                position={[3, 0, 0]}
                rotation={[0, -0.5, 0]}
                title="Project Gamma"
                onClick={() => onSelect({ title: "Project Gamma", desc: "Immersive VR experience." })}
            />
        </group>
    );
};

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <PageLayout
            overlay={
                <>
                    <h2 className="absolute top-24 left-1/2 -translate-x-1/2 text-4xl font-bold text-neon-blue drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                        Featured Projects
                    </h2>

                    <AnimatePresence>
                        {selectedProject && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                                onClick={() => setSelectedProject(null)}
                            >
                                <div className="glass-panel p-8 max-w-2xl w-full" onClick={e => e.stopPropagation()}>
                                    <h3 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h3>
                                    <p className="text-gray-300 mb-6">{selectedProject.desc}</p>
                                    <div className="h-64 bg-black/50 rounded-lg mb-6 flex items-center justify-center border border-neon-blue/30">
                                        <span className="text-neon-blue">3D Preview Placeholder</span>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="px-6 py-2 bg-neon-purple text-white rounded hover:bg-neon-purple/80"
                                    >
                                        Close
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            }
        >
            <ProjectsScene onSelect={setSelectedProject} />
        </PageLayout>
    );
};

export default Projects;
