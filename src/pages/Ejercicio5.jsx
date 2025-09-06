// src/practices/Practica_5.jsx
import React from "react";
import MaterialesSombras from "../components/MaterialesSombras";

const Practica5 = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h3>Experimentación con Materiales y Sombras</h3>
      <div
        style={{
          backgroundColor: "black",
          color: "white",
          minHeight: "100vh",
        }}
      >
        <MaterialesSombras />
      </div>
    </div>
  );
};

export default Practica5;
