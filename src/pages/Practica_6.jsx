// src/pages/Practica_6.jsx
import React from "react";
import CasaEscena from "../components/CasaEscena";

const Practica6 = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Práctica 6: Escena Casa 3D</h2>
      <p>
        En esta práctica exploramos la construcción de una escena completa en
        Three.js con React, incluyendo geometrías, materiales, texturas, luces,
        sombras y ambiente.
      </p>

      <div
        style={{
          backgroundColor: "black",
          minHeight: "100vh",
          padding: "1rem",
        }}
      >
        <CasaEscena />
      </div>
    </div>
  );
};

export default Practica6;
