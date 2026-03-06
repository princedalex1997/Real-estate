import { Canvas } from "@react-three/fiber";
import RotatingApartment from "./RotatingApartment";
import bgImg from "./assets/bg.png";
import { useUI } from "./context/AuthContext";
import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";

export default function Home() {
  const [value, setValue] = useState(0);
  const [isIncreasing, setIsIncreasing] = useState(true);
  const {
    fontSize,
    setFontSize,
    opacity,
    setOpacity,
    items,
    addItem,
    removeItem,
    scrollValue,
    setScollValue,
    rooms,
  } = useUI();
  const direction = useRef(1);

  // console.table(rooms);

  useEffect(() => {
    const scrollThreshold = 3; // Lower threshold makes it feel more responsive
    let accumulatedDelta = 0;

    const handleWheel = (e) => {
      // 1. Detect direction: -1 for Up, 1 for Down
      const isScrollingUp = e.deltaY < 0;

      // 2. We only update after a certain amount of "scrolling effort"
      accumulatedDelta += 1;

      if (accumulatedDelta >= scrollThreshold) {
        setScollValue((prev) => {
          const step = 0.8;
          // Increase if scrolling up, decrease if scrolling down
          const nextValue = isScrollingUp ? prev + step : prev - step;

          // Clamp between 60 and 100
          return Math.min(100, Math.max(60, nextValue));
        });
        accumulatedDelta = 0;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [setScollValue]); // Add dependency for safety

  console.log("scroll value", scrollValue);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background image */}

      <div className="absolute top-0 left-4 z-20 ">
        <Navbar />
      </div>
      <img
        src={bgImg}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover select-none transition-all duration-500 ease-out"
        style={{
          filter: `
           brightness(${scrollValue * 0.7 - (100 - scrollValue) / 2}%)
      contrast(${110 + (100 - scrollValue) * 0.8}%)
      saturate(${scrollValue * 0.85}%)
      hue-rotate(${12 - scrollValue * 0.12}deg)
        `,
        }}
        draggable={false}
      />

      {/* Subtle Blue "Moonlight" Overlay */}
      <div
        className="absolute inset-0 bg-blue-400/10 mix-blend-screen pointer-events-none"
        style={{ opacity: Math.min(0.35, (100 - scrollValue) / 180) }}
      />

      {/* 3D Scene */}
      <Canvas
        className="absolute pt-30 bottom-0 left-68 right-0 z-10"
        camera={{ position: [-10, 10, 48], fov: 45 }}
        gl={{ alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[15, 25, 10]} intensity={1} />
        <RotatingApartment scrollValue={scrollValue} />
      </Canvas>
    </div>
  );
}
