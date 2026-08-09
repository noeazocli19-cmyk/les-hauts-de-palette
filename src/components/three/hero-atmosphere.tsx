"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, Suspense } from "react";
import * as THREE from "three";
import { useDevicePerformance, type DeviceTier } from "@/hooks/use-device-performance";

/**
 * Particules fines type poussière dans un rayon de lumière.
 */
function DustParticles({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.02;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    const mat = ref.current.material as THREE.PointsMaterial;
    mat.opacity = 0.35 + Math.sin(t * 0.4) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#EB6732"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Plans flottants abstraits évoquant les couches de terroir / rayons de lumière.
 */
function FloatingLayers() {
  const g1 = useRef<THREE.Mesh>(null);
  const g2 = useRef<THREE.Mesh>(null);
  const g3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (g1.current) {
      g1.current.rotation.z = t * 0.03;
      g1.current.position.y = Math.sin(t * 0.3) * 0.2;
    }
    if (g2.current) {
      g2.current.rotation.z = -t * 0.02;
      g2.current.position.y = Math.cos(t * 0.25) * 0.25;
    }
    if (g3.current) {
      g3.current.rotation.z = t * 0.015;
      g3.current.position.y = Math.sin(t * 0.2 + 1) * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={g1} position={[0, 0, -3]}>
        <planeGeometry args={[18, 18]} />
        <meshBasicMaterial
          color="#EB6732"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={g2} position={[0, 0, -4]}>
        <planeGeometry args={[14, 14]} />
        <meshBasicMaterial
          color="#7a2e1e"
          transparent
          opacity={0.06}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={g3} position={[0, 0, -5]}>
        <planeGeometry args={[10, 10]} />
        <meshBasicMaterial
          color="#3a1a12"
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Caméra cinématique : micro-mouvements lents.
 */
function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    target.set(
      Math.sin(t * 0.12) * 0.4 + pointer.x * 0.3,
      Math.cos(t * 0.1) * 0.2 + pointer.y * 0.2,
      6
    );
    camera.position.lerp(target, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Scene({ tier }: { tier: DeviceTier }) {
  if (tier === "fallback") return null;
  const particleCount = tier === "high" ? 320 : tier === "medium" ? 180 : 80;

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#EB6732" />
      <directionalLight position={[-5, -2, 2]} intensity={0.3} color="#7a2e1e" />
      <Suspense fallback={null}>
        <DustParticles count={particleCount} />
        {tier !== "low" && <FloatingLayers />}
      </Suspense>
      <CameraRig />
    </>
  );
}

/**
 * Atmosphère 3D du Hero — particules de lumière + couches flottantes.
 * Sert de toile de fond derrière la vraie bouteille (parallaxe 2D).
 */
export function HeroAtmosphere() {
  const tier = useDevicePerformance();

  if (tier === "fallback") {
    return (
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(235,103,50,0.15), transparent 60%)",
        }}
      />
    );
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, tier === "high" ? 2 : 1.5]}
        gl={{ antialias: tier !== "low", alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene tier={tier} />
      </Canvas>
    </div>
  );
}
