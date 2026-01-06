import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useScroll, useTransform, useMotionValue } from 'framer-motion';
import { useEffect } from 'react';

const RingModel = () => {
    const meshRef = useRef();

    // Scroll integration logic manual hook since R3F is in a separate context usually
    // We'll bridge it by listening to window scroll in a simplified way for this specific requirement
    // or pass values via props. For smoother integration, we'll use a direct internal subscription if needed,
    // but simply reading scrollY from lenis/window is often easiest for simple effects.

    useFrame((state) => {
        if (!meshRef.current) return;

        const scrollY = window.scrollY;
        const viewportHeight = window.innerHeight;
        const progress = Math.min(scrollY / (document.body.scrollHeight - viewportHeight), 1);

        // Constant slow idle rotation
        meshRef.current.rotation.y += 0.005;

        // Scroll driven rotation acceleration
        // As you scroll down, it spins a bit faster or tilts
        const targetRotationX = progress * Math.PI * 2; // Full rotations over page

        // Smooth interpolation for "Inertial" feel (simple lerp)
        // We add the scroll influence to the current X rotation
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX + 1.5, 0.05); // Start at ~90deg (flat) looking at camera-ish

        // Parallax / Position shift
        // Move from center (0,0,0) to slightly up/down/back
        // Keyframes based on progress roughly:
        // 0.0 (Hero): Center, large
        // 0.2 (Features): Back, smaller
        // 0.5 (Details): Rotated

        let targetY = 0;
        let targetZ = 0;
        let targetScale = 1.3;

        if (progress < 0.2) {
            // Hero
            targetY = 0;
            targetZ = 0;
            targetScale = 1.5;
        } else if (progress < 0.8) {
            // Middle sections
            targetY = -0.5; // Move down slightly
            targetZ = -2; // Move back
            targetScale = 0.8;
        } else {
            // Footer
            targetY = 0;
            targetZ = 0;
            targetScale = 1.5;
        }

        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);
        meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.05);
        const currentScale = meshRef.current.scale.x;
        const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.05);
        meshRef.current.scale.set(newScale, newScale, newScale);
    });

    // Premium Material setup
    const materialProps = {
        color: '#111111',
        roughness: 0.1,
        metalness: 0.9,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.5,
    };

    return (
        <group>
            <Float
                speed={2} // Animation speed
                rotationIntensity={1} // XYZ rotation intensity
                floatIntensity={0.5} // Up/down float intensity
                floatingRange={[-0.1, 0.1]} // Range of y-axis values
            >
                <mesh ref={meshRef} rotation={[1.5, 0, 0]}>
                    {/* Ring Geometry: Radius, Tube Radius, Radial Segments, Tubular Segments */}
                    <torusGeometry args={[1.8, 0.25, 64, 128]} />
                    <meshPhysicalMaterial {...materialProps} />
                </mesh>

                {/* Inner sensors detail (simple cylinder or thinner torus) */}
                <mesh ref={meshRef} rotation={[1.5, 0, 0]} scale={[0.98, 0.98, 0.98]}>
                    <torusGeometry args={[1.8, 0.26, 64, 128]} />
                    {/* Slightly transparent or different material for 'sensors' look if we wanted, 
                         but for now just keeping it distinct or maybe just part of the main ring.
                         Actually, let's add three small 'bumps' or lights to simulate sensors. 
                     */}
                    <meshStandardMaterial color="#000" roughness={0.5} />
                </mesh>

                {/* Simulated Sensors (Emissive dots) */}
                <group rotation={[1.5, 0, 0]}>
                    {[0, 120, 240].map((deg, i) => (
                        <mesh key={i} position={[1.55 * Math.cos(deg * Math.PI / 180), 1.55 * Math.sin(deg * Math.PI / 180), 0]}>
                            <sphereGeometry args={[0.08, 16, 16]} />
                            <meshStandardMaterial color="#00ff44" emissive="#00ff44" emissiveIntensity={2} toneMapped={false} />
                        </mesh>
                    ))}
                </group>
            </Float>
        </group>
    );
};

const RingScene = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            zIndex: 0, // Behind content
            pointerEvents: 'none', // Allow clicks through
            background: 'transparent'
        }}>
            <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />

                {/* Lighting Environment */}
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#2979ff" /> {/* Blue rim light */}

                {/* Reflections */}
                <Environment preset="city" />

                <RingModel />

                {/* Soft Shadows on 'floor' if we physically placed it, but floating usually doesn't need distinct shadow unless close to bg */}
                {/* <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={10} blur={2.5} far={4} /> */}
            </Canvas>
        </div>
    );
};

export default RingScene;
