"use client";

import { useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { MoonData } from "../lib/Moon";
import useMediaQuery from "../utils/MediaQuery";

type SceneProps = {
  phaseAngleDeg: MoonData["phaseAngleDeg"];
  illumination: MoonData["illumination"];
};

const Moon = ({ isDesktop }: { isDesktop: boolean }) => {
  const { scene } = useGLTF("/models/moon.glb");

  const moonPosition: [number, number, number] = isDesktop
    ? [0, 0, 0]
    : [0, 0.5, 0];

  return <primitive object={scene} position={moonPosition} />;
};

const Scene = ({ phaseAngleDeg, illumination }: SceneProps) => {

  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const camPosition: [number, number, number] = isDesktop
    ? [0, 0, 5]
    : [0, 0, 6];

  const moonTarget: [number, number, number] = isDesktop
    ? [0, 0, 0]
    : [0, 0.5, 0];

  const lightRef = useRef<THREE.DirectionalLight>(null);

  const LIGHT_DISTANCE = 10;

  const intensity = 1.0 + illumination * 0.6;

  const phaseRad = (phaseAngleDeg * Math.PI) / 180;

  const x = Math.sin(phaseRad);
  const z = -Math.cos(phaseRad);

  useEffect(() => {
    if (!lightRef.current) return;

    lightRef.current.target.position.set(...moonTarget);
    lightRef.current.target.updateMatrixWorld();
  }, [isDesktop, moonTarget]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: camPosition, fov: 35 }}
      gl={{ alpha: true }}
      className="absolute! z-1 lg:translate-x-60 xl:translate-x-100"
    >
      <Suspense fallback={null}>

        <Moon isDesktop={isDesktop} />

        <directionalLight
          ref={lightRef}
          position={[
            moonTarget[0] + x * LIGHT_DISTANCE,
            moonTarget[1],
            moonTarget[2] + z * LIGHT_DISTANCE,
          ]}
          intensity={intensity}
        />

        <ambientLight intensity={0.15} />
      </Suspense>
    </Canvas>
  );
};

useGLTF.preload("/models/moon.glb");
export default Scene;
