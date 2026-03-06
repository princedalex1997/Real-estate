// import { useState } from "react";

// export default function Floor({ y, floorIndex, rooms }) {
//   const isGround = floorIndex === 0;
//   const [hoveredRoom, setHoveredRoom] = useState(null);

//   return (
//     <group position={[0, y, 0]}>
//       {/* CORE BLOCK */}
//       <mesh>
//         <boxGeometry args={[12, 3, 6]} />
//         <meshStandardMaterial color="#f3f4f6" />
//       </mesh>

//       {/* FRONT ROOMS */}
//       <group position={[0, 0, 3.05]}>
//         {rooms.map((room, i) => {
//           const x = i === 0 ? -3 : 3; // left / right
//           const isHovered = hoveredRoom === room.id;

//           return (
//             <mesh
//               key={room.id}
//               position={[x, 0, 0]}
//               onPointerEnter={() => setHoveredRoom(room.id)}
//               onPointerLeave={() => setHoveredRoom(null)}
//             >
//               <boxGeometry args={[1.6, 1.6, 0.12]} />
//               <meshStandardMaterial
//                 color={
//                   isHovered
//                     ? "#22c55e"               // hover highlight
//                     : room.isBooked
//                     ? "#ef4444"               // booked = red
//                     : "#60a5fa"               // available = blue
//                 }
//                 emissive={isHovered ? "#16a34a" : "#000000"}
//                 emissiveIntensity={isHovered ? 0.6 : 0}
//               />
//             </mesh>
//           );
//         })}
//       </group>

//       {/* BALCONY (upper floors only) */}
//       {!isGround && (
//         <mesh position={[0, -0.6, 3.9]}>
//           <boxGeometry args={[6, 0.4, 1.2]} />
//           <meshStandardMaterial color="#e5e7eb" />
//         </mesh>
//       )}
//     </group>
//   );
// }

// import { useEffect, useState } from "react";

// export default function HorizontalScrollValue() {
//   const [value, setValue] = useState(0);

//   useEffect(() => {
//     const handleWheel = (e) => {
//       if (e.deltaX === 0) return; // ignore vertical scroll

//       setValue((prev) =>
//         e.deltaX > 0 ? prev + 1 : prev - 1
//       );
//     };

//     window.addEventListener("wheel", handleWheel, { passive: true });

//     return () => {
//       window.removeEventListener("wheel", handleWheel);
//     };
//   }, []);

//   return (
//     <div style={{ fontSize: 24 }}>
//       Value: {value}
//     </div>
//   );
// }

// const [user, setUser] = useState(() => {
//     const saveUser = localStorage.getItem("user");
//     return saveUser ? JSON.parse(saveUser) : null;
//   });

// const VIEWPOINTS = [
//   { id: "north", pos: [0, 1.6, -6], lookAt: [0, 1.5, 0], color: "#3498db" }, // blue
//   { id: "south", pos: [-4, 2, 6], lookAt: [0, 1.5, 0], color: "#e74c3c" }, // red
//   { id: "east", pos: [6, 1.6, 0], lookAt: [0, 1.5, 0], color: "black" },
//   { id: "west", pos: [-6, 1.6, 0], lookAt: [0, 1.5, 0], color: "#f1c40f" },
// ];

// export default function InteriorViewer() {
//   // const [activeView, setActiveView] = useState(VIEWPOINTS[0]);
//   const [activeView, setActiveView] = useState(null);
//   const [isAutoMoving, setIsAutoMoving] = useState(false);

//   return (
//     <div style={{ width: "100vw", height: "100vh", background: "#111" }}>
//       <Canvas shadows>
//         {/* <PerspectiveCamera makeDefault position={[0, 1.6, 6]} fov={65} /> */}
//         {/* <CameraController target={activeView} /> */}
//         <PerspectiveCamera makeDefault position={[0, 1.6, 3]} fov={65} />

//         <OrbitControls
//           enabled={!isAutoMoving}
//           enablePan={false}
//           enableZoom={true}
//           minDistance={2}
//           maxDistance={10}
//           minPolarAngle={0}
//           maxPolarAngle={Math.PI}
//           target={[0, 1.6, 0]}
//         />
//         <ambientLight intensity={0.5} />
//         <pointLight position={[0, 3, 0]} intensity={1.2} />

//         <Room />

//         {/* Furniture */}
//         <Sofa position={[0, 0, -3]} />
//         <Table position={[0, 0, -1]} />
//         <Chair position={[1.4, 0, 0]} />
//         <Chair position={[-1.4, 0, 0]} />

//         {/* Viewpoints */}
//         {VIEWPOINTS.map((vp) => (
//           <ViewPoint
//             position={vp.pos}
//             color={vp.color}
//             onClick={() => {
//               setIsAutoMoving(true);
//               setActiveView(vp);
//             }}
//           />
//         ))}
//       </Canvas>
//     </div>
//   );
// }
<Html
  position={[xValue, 1.4, 0.6]}
  center
  distanceFactor={8}
  style={{ pointerEvents: "auto" }}
>
  <div
    className="relative flex flex-col justify-around items-center p-12 bg-neutral-950/98 text-white rounded-3xl border-2 border-yellow-400 shadow-[0_20px_60px_rgba(0,0,0,0.8)] font-sans"
    style={{ height: "1500px", width: "900px" }} // Keeping fixed dims for 3D scale
    onPointerDown={(e) => e.stopPropagation()}
  >
    {/* Close Button */}
    <button
      onClick={onClose}
      className="absolute top-6 right-8 text-neutral-500 hover:text-white text-[60px] transition-colors"
    >
      ✕
    </button>

    {/* Header Section */}
    <div className="w-full text-center space-y-4">
      <h2 className="text-[90px] font-black text-yellow-400 uppercase tracking-tight">
        Book Room #{room?.id}
      </h2>
      
      <div className="flex flex-col gap-2 text-neutral-300 text-[50px] font-medium">
        <span className="flex items-center justify-center gap-4">
           Floor: <span className="text-white font-bold">{floorNumber}</span>
        </span>
        <span className="flex items-center justify-center gap-4">
          {room?.type} • <span className="text-green-400">${room?.price}</span>
        </span>
        <span className="text-[40px] opacity-80 italic">
          Side View: {room.sideView ? "Panoramic" : "Standard"}
        </span>
      </div>

      <button 
        type="button" 
        onClick={handleNavigate}
        className="mt-6 px-10 py-4 bg-neutral-800 hover:bg-neutral-700 text-yellow-400 text-[40px] font-bold rounded-full border border-yellow-400/30 transition-all active:scale-95"
      >
        View Virtual Tour
      </button>
    </div>

    {/* Conditionals: Form or Booked Message */}
    {room?.isBooked ? (
      <div className="bg-red-900/40 border border-red-500 text-red-100 p-8 rounded-2xl text-[60px] font-bold animate-pulse">
        Already Booked
      </div>
    ) : (
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-10 w-[85%] text-[60px]"
      >
        {/* Name Input */}
        <div className="flex flex-col gap-4">
          <label className="text-neutral-400 font-semibold text-[45px] ml-2">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            required
            className="w-full p-8 bg-black border-2 border-neutral-800 rounded-2xl text-white outline-none focus:border-yellow-400 transition-colors"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        {/* Mobile Input */}
        <div className="flex flex-col gap-4">
          <label className="text-neutral-400 font-semibold text-[45px] ml-2">Mobile Number</label>
          <input
            type="number"
            placeholder="10-digit mobile"
            required
            className="w-full p-8 bg-black border-2 border-neutral-800 rounded-2xl text-white outline-none focus:border-yellow-400 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            onWheel={(e) => e.target.blur()}
          />
        </div>

        {/* Email Input */}
        <div className="flex flex-col gap-4">
          <label className="text-neutral-400 font-semibold text-[45px] ml-2">Email Address</label>
          <input
            type="email"
            placeholder="email@example.com"
            required
            className="w-full p-8 bg-black border-2 border-neutral-800 rounded-2xl text-white outline-none focus:border-yellow-400 transition-colors"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-8 bg-yellow-400 hover:bg-yellow-300 text-black p-10 rounded-2xl font-black text-[70px] uppercase shadow-[0_10px_40px_rgba(251,191,36,0.3)] transition-all active:scale-95"
        >
          Confirm & Pay
        </button>
      </form>
    )}
  </div>
</Html>