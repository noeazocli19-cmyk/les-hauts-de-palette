"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { useDevicePerformance, type DeviceTier } from "@/hooks/use-device-performance";

/* ============================================================
   Texture douce (halo) générée procéduralement pour les particules
   ============================================================ */
function useSoftCircleTexture() {
  return useMemo(() => {
    const size = 64;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.85)");
    g.addColorStop(0.5, "rgba(255,255,255,0.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }, []);
}

/* ============================================================
   Champ de particules — rivière lumineuse terracotta / vin / ambre
   ============================================================ */
function ParticleField({ count }: { count: number }) {
  const tex = useSoftCircleTexture();
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cA = new THREE.Color("#EB6732"); // terracotta
    const cB = new THREE.Color("#7a2e1e"); // vin profond
    const cC = new THREE.Color("#f0a878"); // ambre clair
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      // distribution dans un volume large
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      // couleur : mix entre les 3 teintes
      const t = Math.random();
      if (t < 0.45) tmp.copy(cA);
      else if (t < 0.8) tmp.copy(cC);
      else tmp.copy(cB);
      // variation de luminosité
      const v = 0.6 + Math.random() * 0.4;
      colors[i * 3] = tmp.r * v;
      colors[i * 3 + 1] = tmp.g * v;
      colors[i * 3 + 2] = tmp.b * v;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.06;
    // léger drift vertical global
    pointsRef.current.position.y = Math.sin(t * 0.15) * 0.3;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={tex}
        size={0.14}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        alphaTest={0.001}
      />
    </points>
  );
}

/* ============================================================
   Orbes lumineux — gouttes de vin flottantes, brume douce
   ============================================================ */
function GlowOrbs() {
  const group = useRef<THREE.Group>(null);
  const orbs = useMemo(
    () => [
      { color: "#EB6732", pos: [-4.5, 1.2, -3], scale: 3.0, speed: 0.18, phase: 0 },
      { color: "#7a2e1e", pos: [4.8, -1.4, -4], scale: 3.6, speed: 0.13, phase: 2.1 },
      { color: "#c44a2a", pos: [0.5, 2.6, -6], scale: 2.4, speed: 0.22, phase: 4.3 },
      { color: "#5a1a10", pos: [-2.0, -2.8, -3.5], scale: 3.0, speed: 0.15, phase: 1.2 },
    ],
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const o = orbs[i];
      const m = child as THREE.Mesh;
      m.position.x = o.pos[0] + Math.sin(t * o.speed + o.phase) * 1.2;
      m.position.y = o.pos[1] + Math.cos(t * o.speed * 0.8 + o.phase) * 0.9;
      m.position.z = o.pos[2] + Math.sin(t * o.speed * 0.5 + o.phase) * 0.6;
      const s = o.scale * (1 + Math.sin(t * 0.4 + o.phase) * 0.06);
      m.scale.setScalar(s);
    });
    group.current.rotation.y = t * 0.01;
  });

  return (
    <group ref={group}>
      {orbs.map((o, i) => (
        <mesh key={i} position={o.pos as [number, number, number]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color={o.color}
            transparent
            opacity={0.32}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================
   Structure wireframe profonde — icosaèdres qui tournent lentement
   ============================================================ */
function DeepStructure() {
  const mesh = useRef<THREE.Mesh>(null);
  const mesh2 = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.03;
      mesh.current.rotation.y = t * 0.04;
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = -t * 0.02;
      mesh2.current.rotation.z = t * 0.025;
    }
  });
  return (
    <group position={[0, 0, -8]}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[5.5, 1]} />
        <meshBasicMaterial color="#EB6732" wireframe transparent opacity={0.14} />
      </mesh>
      <mesh ref={mesh2}>
        <icosahedronGeometry args={[8.5, 0]} />
        <meshBasicMaterial color="#9a3a1e" wireframe transparent opacity={0.10} />
      </mesh>
    </group>
  );
}

/* ============================================================
   Parallaxe souris — rotation douce du groupe scène (sûr :
   ne touche pas à la caméra, évite les conflits de matrix R3F)
   ============================================================ */
function SceneParallax({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const rotX = useRef(0);
  const rotY = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    // Lerp doux vers la rotation cible dictée par la souris
    const targetY = pointer.x * 0.18;
    const targetX = -pointer.y * 0.12;
    rotY.current += (targetY - rotY.current) * Math.min(1, delta * 2.5);
    rotX.current += (targetX - rotX.current) * Math.min(1, delta * 2.5);
    group.current.rotation.y = rotY.current;
    group.current.rotation.x = rotX.current;
  });

  return <group ref={group}>{children}</group>;
}

/* ============================================================
   Scène complète
   ============================================================ */
function Scene({ tier }: { tier: DeviceTier }) {
  if (tier === "fallback") return null;
  const particleCount =
    tier === "high" ? 2200 : tier === "medium" ? 1300 : 500;

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 4, 5]} intensity={0.5} color="#EB6732" />
      <SceneParallax>
        <ParticleField count={particleCount} />
        {tier !== "low" && <GlowOrbs />}
        {tier !== "low" && <DeepStructure />}
      </SceneParallax>
    </>
  );
}

/* ============================================================
   Fallback CSS — dégradé cinématique si WebGL indisponible
   ============================================================ */
function CSSFallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none scene-wrap"
      style={{
        background:
          "radial-gradient(ellipse at 30% 20%, rgba(235,103,50,0.18), transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(122,46,30,0.22), transparent 55%)",
      }}
    />
  );
}

/* ============================================================
   Export — toile de fond 3D globale, fixe, derrière le contenu
   ============================================================ */
export function SceneBackground() {
  const tier = useDevicePerformance();

  if (tier === "fallback") return <CSSFallback />;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="scene-wrap absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 9], fov: 50 }}
          dpr={[1, tier === "high" ? 2 : 1.5]}
          gl={{
            antialias: tier !== "low",
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <Scene tier={tier} />
        </Canvas>
      </div>
      {/* Voile dégradé pour lisibilité du contenu — adaptatif (clair/sombre) */}
      <div className="scene-veil absolute inset-0" />
    </div>
  );
}
