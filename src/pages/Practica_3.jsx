import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const Practica3 = () => {
  return (
    <Canvas
      shadows
      camera={{ position: [1, 1, 2], fov: 75 }}
    >
      {/* Luz Ambiental */}
      <ambientLight color={0xffffff} intensity={0.5} />

      {/* Luz Direccional */}
      <directionalLight
        color={0xffcc00}
        intensity={0.7}
        position={[1, 1, 1]}
        castShadow
      />

      {/* Luz Hemisférica */}
      <hemisphereLight
        skyColor={0x0000ff}
        groundColor={0xff0000}
        intensity={0.6}
      />

      {/* Luz Puntual */}
      <pointLight
        color={0xff9000}
        intensity={1}
        distance={10}
        decay={2}
        position={[0, 1, 1]}
      />

      {/* Luz Spot */}
      <spotLight
        color={0x78ff00}
        intensity={2}
        distance={10}
        angle={Math.PI * 0.1}
        penumbra={0.25}
        decay={1}
        position={[0, 2, 3]}
        castShadow
      />

      {/* Luz de Área Rectangular */}
      <rectAreaLight
        color={0x4e00ff}
        intensity={5}
        width={3}
        height={3}
        position={[-1.5, 0, 1.5]}
      />

      {/* Objetos de prueba */}
      <mesh position={[-1.5, 0, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      <mesh castShadow>
        <boxGeometry args={[0.75, 0.75, 0.75]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      <mesh position={[1.5, 0, 0]} castShadow>
        <torusGeometry args={[0.3, 0.2, 32, 64]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]} receiveShadow>
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      {/* Controles de Cámara */}
      <OrbitControls />
    </Canvas>
  );
};

export default Practica3;
