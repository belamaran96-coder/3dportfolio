import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations, Float, Html } from '@react-three/drei';
import { useGlobal } from '../context/GlobalContext';
import * as THREE from 'three';

// Placeholder URL if local file missing (using a simple bot from a CDN or just primitives)
// For this project, we assume public/robot.glb exists or we handle error.
const ROBOT_URL = '/robot.glb';

const RobotAssistant = (props) => {
    const group = useRef();
    const { nodes, materials, animations } = useGLTF(ROBOT_URL, true); // true for draco if set up
    const { actions } = useAnimations(animations, group);
    const { robotState, isListening } = useGlobal();
    const { camera, mouse } = useThree();

    // Fallback if no GLB found or just to be safe
    const [error, setError] = useState(false);

    useEffect(() => {
        // Play animations based on state
        // Assuming standard mixamo/blender animation names like 'Idle', 'Talk', 'Walk'
        // We will map them safely.
        const currentAction = actions?.[robotState] || actions?.['Idle'] || actions?.[Object.keys(actions)[0]];

        if (currentAction) {
            currentAction.reset().fadeIn(0.5).play();
            return () => currentAction.fadeOut(0.5);
        }
    }, [robotState, actions]);

    useFrame((state) => {
        if (!group.current) return;

        // Floating animation (manual or via Float component)
        // Look at mouse
        const x = (mouse.x * window.innerWidth) / 2;
        const y = (mouse.y * window.innerHeight) / 2;

        // Smooth look at
        const target = new THREE.Vector3(state.mouse.x * 5, state.mouse.y * 5, 10);
        group.current.lookAt(target);

        // Pulse effect when listening
        if (isListening) {
            group.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 10) * 0.05);
        } else {
            group.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
        }
    });

    if (error || !nodes) {
        return (
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <group ref={group} {...props} dispose={null}>
                    {/* Fallback Robot Visual: A glowing capsule */}
                    <mesh>
                        <capsuleGeometry args={[0.5, 1.5, 4, 8]} />
                        <meshStandardMaterial
                            color="#00f3ff"
                            emissive="#00f3ff"
                            emissiveIntensity={robotState === 'Talking' ? 2 : 0.5}
                            roughness={0.2}
                            metalness={0.8}
                        />
                    </mesh>
                    {/* Eyes */}
                    <mesh position={[0.2, 0.4, 0.4]}>
                        <sphereGeometry args={[0.1]} />
                        <meshBasicMaterial color="white" />
                    </mesh>
                    <mesh position={[-0.2, 0.4, 0.4]}>
                        <sphereGeometry args={[0.1]} />
                        <meshBasicMaterial color="white" />
                    </mesh>

                    {/* Hologram Ring */}
                    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
                        <torusGeometry args={[0.8, 0.02, 16, 32]} />
                        <meshBasicMaterial color="#bc13fe" transparent opacity={0.5} />
                    </mesh>

                    {/* Label */}
                    <Html position={[0, 1.2, 0]} center>
                        <div className={`text-xs font-mono text-neon-blue ${robotState === 'Thinking' ? 'animate-pulse' : ''}`}>
                            {robotState === 'Thinking' ? 'PROCESSING...' : 'AI ASSISTANT'}
                        </div>
                    </Html>
                </group>
            </Float>
        );
    }

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={group} {...props} dispose={null}>
                <primitive object={nodes.Scene || nodes.root} />
                {/* Add particles or effects here */}
            </group>
        </Float>
    );
};

// Preload
useGLTF.preload(ROBOT_URL);

export default RobotAssistant;
