import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GUI } from "lil-gui";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const TiposLuces = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Escena
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    // Cámara
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(3, 2, 5);
    camera.lookAt(0, 1, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // Controles de órbita (para rotar y hacer zoom con el mouse)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // movimiento más suave

    // Esfera
    const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x00aaff });
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      sphereMaterial
    );
    sphere.position.set(0, 1, 0);
    sphere.castShadow = true;
    scene.add(sphere);

    // Base
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(15, 15),
      new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0;
    plane.receiveShadow = true;
    scene.add(plane);

    // Luces
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(3, 5, 3);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // GUI
    const gui = new GUI();
    gui.add(ambientLight, "intensity", 0, 3, 0.1).name("Ambient Intensity");
    gui
      .addColor({ color: ambientLight.color.getHex() }, "color")
      .name("Ambient Color")
      .onChange((value) => ambientLight.color.set(value));

    gui.add(pointLight, "intensity", 0, 5, 0.1).name("Point Intensity");

    gui
      .addColor({ color: sphereMaterial.color.getHex() }, "color")
      .name("Sphere Color")
      .onChange((value) => sphereMaterial.color.set(value));

    // Animación
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update(); //actualizar la cámara con controles
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      mountRef.current.removeChild(renderer.domElement);
      gui.destroy();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100vh" }} />;
};

export default TiposLuces;
