import { useThree, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import * as THREE from "three";
import { useEffect, useRef } from "react";
import Apartment from "../Apartment";

export default function Scene() {
  const { camera } = useThree();
  const apartmentRef = useRef();

  const bgTexture = useLoader(TextureLoader, "/src/assets/bg.png");

  useEffect(() => {
    bgTexture.mapping = THREE.EquirectangularReflectionMapping;
  }, [bgTexture]);

  useFrame(() => {
    const maxScroll =
      document.body.scrollWidth - window.innerWidth;
    const progress = window.scrollX / maxScroll || 0;

    const rotation = progress * Math.PI * 2;

    if (apartmentRef.current) {
      apartmentRef.current.rotation.y = rotation;
    }

    camera.rotation.y = rotation * 0.15;
  });

  return (
    <>
      {/* Environment background */}
      <mesh>
        <sphereGeometry args={[50, 64, 64]} />
        <meshBasicMaterial
          map={bgTexture}
          side={THREE.BackSide}
        />
      </mesh>

      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <Apartment ref={apartmentRef} />
    </>
  );
}