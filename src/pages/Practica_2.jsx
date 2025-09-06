import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

const Practica2 = () => {
  return (
    <Canvas
      style={{ width: "100vw", height: "100vh", background: "black" }}
      camera={{ position: [5, 5, 10], fov: 50 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />

      {/* Grupo con 3 cubos */}
      <group
        rotation={[0, Math.PI / 4, 0]}      // Rotación en Y (45 grados)
        scale={[1.5, 1.5, 1.5]}             // Escala en los 3 ejes
        position={[0, 2, 0]}                // Traslación del grupo completo
      >
        {/* Cubo 1 */}
        <mesh position={[-2, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="red" />
        </mesh>

        {/* Cubo 2 */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="green" />
        </mesh>

        {/* Cubo 3 */}
        <mesh position={[2, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="blue" />
        </mesh>
      </group>

      <axesHelper args={[5]} />
      <OrbitControls />
    </Canvas>
  );
};

export default Practica2;
