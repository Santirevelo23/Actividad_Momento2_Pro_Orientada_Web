// src/pages/Practica_5.jsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Leva } from "leva";
import MaterialesSombras from "../components/MaterialesSombras";

const Practica5 = () => {
  return (
    <div className="w-full h-screen">
      <Canvas shadows camera={{ position: [4, 4, 6], fov: 50 }}>
        <OrbitControls />
        <MaterialesSombras />
      </Canvas>
      <Leva collapsed />
    </div>
  );
};

export default Practica5;
