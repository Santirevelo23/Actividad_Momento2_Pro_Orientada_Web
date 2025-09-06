// src/components/MaterialesSombras.jsx
import React, { useMemo } from "react";
import { useControls } from "leva";
import * as THREE from "three";

const MaterialesSombras = () => {
  // GUI - controles para el material
  const { materialType, metalness, roughness, color } = useControls("Material", {
    materialType: {
      value: "standard",
      options: ["standard", "phong", "lambert"],
    },
    color: "#00ff88",
    metalness: { value: 0.5, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.5, min: 0, max: 1, step: 0.01 },
  });

  // Elegir material dinámicamente según la GUI
  const material = useMemo(() => {
    switch (materialType) {
      case "phong":
        return new THREE.MeshPhongMaterial({ color, shininess: 100 });
      case "lambert":
        return new THREE.MeshLambertMaterial({ color });
      default:
        return new THREE.MeshStandardMaterial({ color, metalness, roughness });
    }
  }, [materialType, metalness, roughness, color]);

  return (
    <>
      {/* Esfera */}
      <mesh castShadow receiveShadow position={[-1.2, 0.5, 0]} material={material}>
        <sphereGeometry args={[0.5, 32, 32]} />
      </mesh>

      {/* Cubo */}
      <mesh castShadow receiveShadow position={[1.2, 0.5, 0]} material={material}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>

      {/* Base */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Luces */}
      <ambientLight intensity={0.3} />
      <directionalLight
        castShadow
        position={[3, 5, 5]}
        intensity={1}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </>
  );
};

export default MaterialesSombras;
