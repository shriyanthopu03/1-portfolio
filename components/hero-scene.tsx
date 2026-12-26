import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef } from "react";
import type { ReactNode } from "react";
import type { Group, Mesh } from "three";

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface CrystalSpec {
  pos: [number, number, number];
  scale: number;
  kind: "octa" | "ico" | "tetra";
  color: string;
  opacity: number;
  wireframe?: boolean;
  speed: number;
  rotSpeed: [number, number, number];
}

const CRYSTALS: CrystalSpec[] = [
  // Left side floating field
  { pos: [-5.4, 2.5, -2.6], scale: 0.42, kind: "octa", color: "#92b4a6", opacity: 0.28, speed: 1.0, rotSpeed: [0.16, 0.24, 0.08] },
  { pos: [-4.6, -0.8, -3.2], scale: 0.3, kind: "octa", color: "#d6a199", opacity: 0.22, speed: 1.25, rotSpeed: [0.12, -0.2, 0.1] },
  { pos: [-5.8, -2.4, -2.2], scale: 0.52, kind: "ico", color: "#92b4a6", opacity: 0.18, wireframe: true, speed: 0.85, rotSpeed: [0.1, 0.18, 0.05] },
  { pos: [-3.2, 1.8, -4.0], scale: 0.26, kind: "tetra", color: "#ffd100", opacity: 0.22, speed: 1.4, rotSpeed: [0.22, 0.14, 0.12] },
  { pos: [-2.2, -2.1, -3.6], scale: 0.38, kind: "octa", color: "#92b4a6", opacity: 0.2, speed: 1.1, rotSpeed: [0.14, 0.2, -0.06] },

  // Center subtle depth crystals
  { pos: [-0.8, 2.9, -4.5], scale: 0.34, kind: "octa", color: "#c5dba8", opacity: 0.16, speed: 0.9, rotSpeed: [0.09, 0.15, 0.06] },
  { pos: [0.9, -2.7, -4.2], scale: 0.45, kind: "octa", color: "#92b4a6", opacity: 0.18, speed: 1.05, rotSpeed: [0.12, -0.16, 0.09] },
  { pos: [0.3, 0.4, -5.4], scale: 0.68, kind: "ico", color: "#d6a199", opacity: 0.11, wireframe: true, speed: 0.7, rotSpeed: [0.06, 0.1, 0.04] },

  // Right side floating field
  { pos: [5.2, 2.1, -2.5], scale: 0.48, kind: "octa", color: "#92b4a6", opacity: 0.28, speed: 1.15, rotSpeed: [-0.14, 0.22, 0.08] },
  { pos: [4.3, 0.1, -3.4], scale: 0.32, kind: "octa", color: "#ffd100", opacity: 0.2, speed: 1.35, rotSpeed: [0.2, -0.14, 0.1] },
  { pos: [5.7, -1.9, -2.4], scale: 0.56, kind: "octa", color: "#c5dba8", opacity: 0.22, speed: 0.95, rotSpeed: [0.1, 0.19, -0.07] },
  { pos: [3.3, -2.5, -3.5], scale: 0.38, kind: "tetra", color: "#d6a199", opacity: 0.22, speed: 1.2, rotSpeed: [0.18, 0.12, -0.08] },
  { pos: [2.8, 2.8, -4.1], scale: 0.5, kind: "ico", color: "#92b4a6", opacity: 0.16, wireframe: true, speed: 0.8, rotSpeed: [0.08, -0.15, 0.06] },
];

function FloatingCrystal({ spec }: { spec: CrystalSpec }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.rotation.x += spec.rotSpeed[0] * dt;
    mesh.rotation.y += spec.rotSpeed[1] * dt;
    mesh.rotation.z += spec.rotSpeed[2] * dt;
  });

  return (
    <Float speed={spec.speed} rotationIntensity={0.28} floatIntensity={0.62}>
      <mesh ref={meshRef} position={spec.pos} scale={spec.scale}>
        {spec.kind === "octa" && <octahedronGeometry args={[1, 0]} />}
        {spec.kind === "ico" && <icosahedronGeometry args={[1, spec.wireframe ? 1 : 0]} />}
        {spec.kind === "tetra" && <tetrahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={spec.color}
          transparent
          opacity={spec.opacity}
          wireframe={Boolean(spec.wireframe)}
          flatShading
          roughness={0.34}
          metalness={0.18}
        />
      </mesh>
    </Float>
  );
}

function AmbientWorldRig() {
  const groupRef = useRef<Group>(null);
  const blobRef = useRef<Mesh>(null);
  const blob2Ref = useRef<Mesh>(null);
  const ringARef = useRef<Mesh>(null);
  const ringBRef = useRef<Mesh>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = window.scrollY / maxScroll;
    };

    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const crystals = useMemo(() => CRYSTALS, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const progress = scrollRef.current;

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.14 + progress * 0.48;
      const targetRotX = -pointerRef.current.y * 0.09 + (progress - 0.5) * 0.24;
      const targetPosY = (progress - 0.5) * 0.9;

      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * dt * 2.4;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * dt * 2.4;
      groupRef.current.position.y += (targetPosY - groupRef.current.position.y) * dt * 2.2;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.1 + progress * 1.4;
      ringARef.current.rotation.x = 0.72 + Math.sin(t * 0.35) * 0.1;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.08 - progress * 1.1;
      ringBRef.current.rotation.y = 0.4 + Math.cos(t * 0.3) * 0.12;
    }

    if (blobRef.current) {
      const targetX = -1.6 + pointerRef.current.x * 0.85;
      const targetY = 0.15 + pointerRef.current.y * 0.55 + Math.sin(t * 0.6) * 0.18;
      blobRef.current.position.x += (targetX - blobRef.current.position.x) * dt * 2.1;
      blobRef.current.position.y += (targetY - blobRef.current.position.y) * dt * 2.1;
      blobRef.current.rotation.y = t * 0.22;
      blobRef.current.rotation.x = t * 0.14;
    }

    if (blob2Ref.current) {
      const targetX = 3.2 - pointerRef.current.x * 0.5;
      const targetY = -1.45 - pointerRef.current.y * 0.38 + Math.cos(t * 0.5) * 0.22;
      blob2Ref.current.position.x += (targetX - blob2Ref.current.position.x) * dt * 1.6;
      blob2Ref.current.position.y += (targetY - blob2Ref.current.position.y) * dt * 1.6;
      blob2Ref.current.rotation.y = -t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Interactive organic Three.js Liquid Blobs */}
      <mesh ref={blobRef} position={[-1.6, 0.15, -3.4]} scale={1.55}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#175c43"
          emissive="#0d3d2b"
          emissiveIntensity={0.45}
          distort={0.42}
          speed={2.1}
          roughness={0.18}
          metalness={0.62}
          transparent
          opacity={0.55}
        />
      </mesh>

      <mesh ref={blob2Ref} position={[3.2, -1.45, -4.1]} scale={1.15}>
        <sphereGeometry args={[1, 56, 56]} />
        <MeshDistortMaterial
          color="#e6fb00"
          emissive="#8a9600"
          emissiveIntensity={0.22}
          distort={0.46}
          speed={2.4}
          roughness={0.2}
          metalness={0.52}
          transparent
          opacity={0.2}
        />
      </mesh>
      <Sparkles
        count={68}
        scale={[15, 9, 6]}
        size={1.7}
        speed={0.24}
        opacity={0.34}
        color="#d6a199"
      />
      <Sparkles
        count={52}
        scale={[14, 9, 6]}
        size={1.4}
        speed={0.2}
        opacity={0.26}
        color="#ffd100"
      />
      <Sparkles
        count={48}
        scale={[14, 9, 6]}
        size={1.5}
        speed={0.22}
        opacity={0.26}
        color="#92b4a6"
      />

      {crystals.map((spec, idx) => (
        <FloatingCrystal key={idx} spec={spec} />
      ))}

      <Float speed={0.85} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh ref={ringARef} position={[4.1, 0.8, -3.6]}>
          <torusGeometry args={[1.65, 0.014, 14, 96]} />
          <meshStandardMaterial
            color="#92b4a6"
            transparent
            opacity={0.22}
            roughness={0.35}
          />
        </mesh>
      </Float>

      <Float speed={0.95} rotationIntensity={0.22} floatIntensity={0.4}>
        <mesh ref={ringBRef} position={[-4.2, -1.1, -3.8]}>
          <torusGeometry args={[1.35, 0.012, 14, 84]} />
          <meshStandardMaterial
            color="#d6a199"
            transparent
            opacity={0.2}
            roughness={0.35}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene() {
  return (
    <CanvasErrorBoundary>
      <div className="ambient-webgl" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={1.15} color="#dcebe3" />
          <directionalLight position={[5, 6, 6]} intensity={2.2} color="#fff7de" />
          <directionalLight position={[-6, -3, 4]} intensity={1.1} color="#8eb2a3" />
          <AmbientWorldRig />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

function PortraitSparkleRig() {
  const { pointer } = useThree();
  const groupRef = useRef<Group>(null);
  const ringRef = useRef<Mesh>(null);
  const octaARef = useRef<Mesh>(null);
  const octaBRef = useRef<Mesh>(null);
  const tetraRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.22 - groupRef.current.rotation.y) * dt * 3.2;
      groupRef.current.rotation.x += (-pointer.y * 0.16 - groupRef.current.rotation.x) * dt * 3.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = 0.9 + Math.sin(t * 0.8) * 0.2;
    }

    if (octaARef.current) {
      octaARef.current.rotation.x = t * 0.7;
      octaARef.current.rotation.y = t * 0.95;
    }

    if (octaBRef.current) {
      octaBRef.current.rotation.x = -t * 0.6;
      octaBRef.current.rotation.y = t * 0.8;
    }

    if (tetraRef.current) {
      tetraRef.current.rotation.y = -t * 0.9;
      tetraRef.current.rotation.z = t * 0.55;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.1} rotationIntensity={0.65} floatIntensity={0.7}>
        <mesh ref={octaARef} position={[-1.28, 1.38, 0.2]} scale={0.18}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#fffbe0"
            roughness={0.22}
            metalness={0.2}
            flatShading
            transparent
            opacity={0.92}
          />
        </mesh>
      </Float>

      <Float speed={1.7} rotationIntensity={0.55} floatIntensity={0.65}>
        <mesh ref={octaBRef} position={[1.32, 0.92, 0.15]} scale={0.15}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#0c3426"
            transparent
            opacity={0.28}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={0.7} floatIntensity={0.6}>
        <mesh ref={tetraRef} position={[-1.34, -0.55, 0.22]} scale={0.13}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#d6a199"
            roughness={0.28}
            metalness={0.18}
            flatShading
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh ref={ringRef} position={[1.18, -1.18, -0.15]} scale={0.42}>
          <torusGeometry args={[1, 0.045, 14, 48]} />
          <meshStandardMaterial
            color="#fff7cc"
            transparent
            opacity={0.58}
            roughness={0.2}
            metalness={0.25}
          />
        </mesh>
      </Float>

      <Sparkles count={36} scale={[3.4, 4.4, 1.4]} size={2.6} speed={0.42} opacity={0.75} color="#fffef0" />
      <Sparkles count={16} scale={[3.1, 4.1, 1.1]} size={2.0} speed={0.34} opacity={0.48} color="#0c3426" />
    </group>
  );
}

export function PortraitScene() {
  return (
    <CanvasErrorBoundary>
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, 0, 4.5], fov: 42 }}
        className="portrait-canvas"
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[2, 3, 4]} intensity={1.8} />
        <PortraitSparkleRig />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
