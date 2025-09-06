import React, { Suspense, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// =============================
// Piso
// =============================
function Piso() {
  const [color, displacement] = useLoader(THREE.TextureLoader, [
    "/assets/piso_difuso.jpg",
    "/assets/piso_desplazamiento.jpg",
  ]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[30, 30, 100, 100]} />
      <meshStandardMaterial
        map={color}
        displacementMap={displacement}
        displacementScale={0.2}
        displacementBias={-0.05}
        roughness={0.8}
      />
    </mesh>
  );
}

// =============================
// Casa
// =============================
function Casa() {
  const paredTexture = useLoader(THREE.TextureLoader, "/assets/pared_difusa.jpg");
  const techoTexture = useLoader(THREE.TextureLoader, "/assets/techo_difuso.jpg");
  const maderaTexture = useLoader(THREE.TextureLoader, "/assets/madera_difusa.jpg");

  techoTexture.wrapS = techoTexture.wrapT = THREE.RepeatWrapping;
  techoTexture.rotation = Math.PI / 4;
  techoTexture.center.set(0.5, 0.5);

  return (
    <group position={[0, 0, 0]}>
      <mesh castShadow receiveShadow position={[0, 1, 0]}>
        <boxGeometry args={[3, 2, 3]} />
        <meshStandardMaterial map={paredTexture} />
      </mesh>

      <mesh position={[0, 2.75, 0]} castShadow>
        <coneGeometry args={[2.5, 1.5, 20]} />
        <meshStandardMaterial map={techoTexture} />
      </mesh>

      <mesh position={[0, 0.6, 1.55]} castShadow>
        <boxGeometry args={[0.8, 1.2, 0.1]} />
        <meshStandardMaterial map={maderaTexture} />
      </mesh>
    </group>
  );
}

// =============================
// Cruces reemplazando tumbas
// =============================
function Cruces() {
  const piedraTexture = useLoader(THREE.TextureLoader, "/assets/piedra_difusa.jpg");

  const cruces = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const x = Math.cos(angle) * 6;
    const z = Math.sin(angle) * 6;

    cruces.push(
      <group key={i} position={[x, 0, z]} castShadow>
        {/* Mástil vertical */}
        <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[0.2, 1, 0.2]} />
          <meshStandardMaterial map={piedraTexture} />
        </mesh>
        {/* Brazos horizontal centrado */}
        <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
          <boxGeometry args={[0.6, 0.2, 0.2]} />
          <meshStandardMaterial map={piedraTexture} />
        </mesh>
      </group>
    );
  }

  return <group>{cruces}</group>;
}

// =============================
// Fantasmas animados
// =============================
function Fantasmas() {
  const ghost1 = useRef();
  const ghost2 = useRef();
  const ghost3 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ghost1.current.position.x = Math.cos(t * 0.5) * 4;
    ghost1.current.position.z = Math.sin(t * 0.5) * 4;
    ghost1.current.position.y = 1 + Math.sin(t * 3) * 0.3;

    ghost2.current.position.x = Math.cos(-t * 0.32) * 5;
    ghost2.current.position.z = Math.sin(-t * 0.32) * 5;
    ghost2.current.position.y = 1 + Math.sin(t * 4) * 0.3;

    ghost3.current.position.x = Math.cos(t * 0.7) * 6;
    ghost3.current.position.z = Math.sin(t * 0.7) * 6;
    ghost3.current.position.y = 1 + Math.sin(t * 5) * 0.3;
  });

  const ghostMaterial = new THREE.MeshStandardMaterial({
    color: "white",
    transparent: true,
    opacity: 0.6,
    roughness: 0.5,
    metalness: 0.1,
  });

  return (
    <>
      {/* Fantasma 1 */}
      <group ref={ghost1}>
        <mesh position={[0, 0.5, 0]} material={ghostMaterial}>
          <sphereGeometry args={[0.25, 16, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={ghostMaterial}>
          <coneGeometry args={[0.25, 0.8, 16]} />
        </mesh>
      </group>

      {/* Fantasma 2 */}
      <group ref={ghost2}>
        <mesh position={[0, 0.5, 0]} material={ghostMaterial}>
          <sphereGeometry args={[0.25, 16, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={ghostMaterial}>
          <coneGeometry args={[0.25, 0.8, 16]} />
        </mesh>
      </group>

      {/* Fantasma 3 */}
      <group ref={ghost3}>
        <mesh position={[0, 0.5, 0]} material={ghostMaterial}>
          <sphereGeometry args={[0.25, 16, 16]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={ghostMaterial}>
          <coneGeometry args={[0.25, 0.8, 16]} />
        </mesh>
      </group>
    </>
  );
}

// =============================
// Cielo con textura
// =============================
function Cielo() {
  const texturaCielo = useLoader(THREE.TextureLoader, "/assets/cielo.jpg");

  return (
    <mesh>
      <sphereGeometry args={[50, 60, 60]} />
      <meshBasicMaterial map={texturaCielo} side={THREE.BackSide} />
    </mesh>
  );
}

// =============================
// Escena principal
// =============================
export default function CasaEscena() {
  return (
    <Canvas shadows camera={{ position: [8, 6, 8], fov: 50 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 15, 10]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-15}
          shadow-camera-right={15}
          shadow-camera-top={15}
          shadow-camera-bottom={-15}
          shadow-camera-near={1}
          shadow-camera-far={40}
        />

        <Piso />
        <Casa />
        <Cruces />
        <Fantasmas />
        <Cielo />

        <OrbitControls />
      </Suspense>
    </Canvas>
  );
}
