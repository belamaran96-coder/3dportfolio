import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Loader } from '@react-three/drei';
import { motion } from 'framer-motion';
import RobotAssistant from './RobotAssistant';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

const PageLayout = ({ children, overlay }) => {
    return (
        <div className="w-full h-screen relative">
            {/* 3D Scene */}
            <div className="absolute inset-0 z-0">
                <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }}>
                    <Suspense fallback={null}>
                        <color attach="background" args={['#050505']} />

                        {/* Lighting */}
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} />
                        <spotLight position={[-10, 10, -10]} angle={0.3} penumbra={1} intensity={2} castShadow />

                        {/* Environment */}
                        <Environment preset="city" />

                        {/* Page Specific Content */}
                        {children}

                        {/* Global Robot */}
                        <RobotAssistant position={[3, -1, 0]} rotation={[0, -0.5, 0]} scale={0.8} />

                        {/* Post Processing */}
                        <EffectComposer disableNormalPass>
                            <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
                            <Noise opacity={0.05} />
                            <Vignette eskil={false} offset={0.1} darkness={1.1} />
                        </EffectComposer>

                        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
                    </Suspense>
                </Canvas>
            </div>

            {/* UI Overlay */}
            <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-6xl px-4 md:px-12 pointer-events-auto"
                >
                    {overlay}
                </motion.div>
            </div>

            <Loader />
        </div>
    );
};

export default PageLayout;
