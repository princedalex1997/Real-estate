import React, { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { TextureLoader, DoubleSide } from "three";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useUI } from "../context/AuthContext";

/* ---------------- CAMERA VIEWPOINTS ---------------- */

const VIEWPOINTS = [
  {
    id: "north",
    pos: [0, 1.6, -5.2],
    lookAt: [0, 1.6, 0],
    color: "#111184",
    navigate: false,
  },
  {
    id: "south",
    pos: [-4, 2, 6],
    lookAt: [0, 1.5, 0],
    color: "#111184",
    navigate: false,
  },
  {
    id: "east",
    pos: [5.2, 1.6, 3.8],
    lookAt: [0, 1.5, 0],
    color: "#111184",
    navigate: true,
  },
  {
    id: "west",
    pos: [-6, 1.6, 0],
    lookAt: [0, 1.5, 0],
    color: "#111184",
    navigate: false,
  },
];

/* ---------------- CAMERA CONTROLLER ---------------- */

function CameraController({ target, onFinish }) {
  const pos = new THREE.Vector3();
  const look = new THREE.Vector3();

  useFrame(({ camera }) => {
    if (!target) return;

    // LOCK Y (vertical)
    const fixedY = 1.6;

    pos.set(target.pos[0], fixedY, target.pos[2]);
    look.set(target.lookAt[0], fixedY, target.lookAt[2]);

    camera.position.lerp(pos, 0.08);
    camera.lookAt(look);

    if (camera.position.distanceTo(pos) < 0.05) {
      onFinish();
    }
  });

  return null;
}

/* ---------------- VIEWPOINT MARKER ---------------- */

function ViewPoint({ position, color, active, onClick }) {
  return (
    <mesh position={position} onClick={onClick}>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={active ? 2 : 0.5}
      />
    </mesh>
  );
}

/* ---------------- ROOM ---------------- */

function Room() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#eeeeee" />
      </mesh>

      {/* Ceiling */}
      {/* <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#dddddd" />
      </mesh> */}
      <Ceiling />

      {/* Blue wall */}
      <ImageWall position={[0, 2, -6]} rotation={[0, 0, 0]} image="/bed.jpg" />

      <Window
        position={[0, 2, -5.99]} // slightly in front
        rotation={[0, 0, 0]}
      />

      {/* Red wall */}
      {/* <mesh position={[0, 2, 6]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial color="#e74c3c" />
      </mesh> */}
      <ImageWall
        position={[0, 2, 6]}
        rotation={[0, Math.PI, 0]}
        image="/bed1.jpg"
      />

      <Window position={[0, 2, 5.99]} rotation={[0, Math.PI, 0]} />

      {/* <mesh position={[-6, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial color="#2ecc71" />
      </mesh> */}
      <ImageWall
        position={[-6, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        image="/bed2.jpg"
      />
      <ImageWall
        position={[-6, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        image="/bed2.jpg"
      />

      {/* <mesh position={[6, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial color="#f1c40f" />
      </mesh> */}
      <Door
        position={[
          5.99, // slightly in front of wall (x)
          1, // bottom aligned (half of door height)
          4, // right side of the wall
        ]}
        rotation={[0, -Math.PI / 2, 0]}
      />
    </group>
  );
}

/* ---------------- FURNITURE ---------------- */

function Sofa({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[3, 0.5, 1.2]} />
        <meshStandardMaterial color="#555" />
      </mesh>

      <mesh position={[0, 1, -0.5]}>
        <boxGeometry args={[3, 1, 0.3]} />
        <meshStandardMaterial color="#666" />
      </mesh>

      <mesh position={[-1.6, 0.8, 0]}>
        <boxGeometry args={[0.3, 0.8, 1.2]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      <mesh position={[1.6, 0.8, 0]}>
        <boxGeometry args={[0.3, 0.8, 1.2]} />
        <meshStandardMaterial color="#444" />
      </mesh>
    </group>
  );
}

function Table({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 0.1, 1.2]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>

      {[
        [-0.75, 0.4, -0.5],
        [0.75, 0.4, -0.5],
        [-0.75, 0.4, 0.5],
        [0.75, 0.4, 0.5],
      ].map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial color="#5a3a1a" />
        </mesh>
      ))}
    </group>
  );
}

function Chair({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.6]} />
        <meshStandardMaterial color="#7a4a24" />
      </mesh>

      <mesh position={[0, 0.9, -0.25]}>
        <boxGeometry args={[0.6, 0.6, 0.1]} />
        <meshStandardMaterial color="#6b3f1f" />
      </mesh>

      {[
        [-0.25, 0.25, -0.25],
        [0.25, 0.25, -0.25],
        [-0.25, 0.25, 0.25],
        [0.25, 0.25, 0.25],
      ].map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.1, 0.5, 0.1]} />
          <meshStandardMaterial color="#4b2e15" />
        </mesh>
      ))}
    </group>
  );
}

function Ceiling() {
  const texture = useLoader(TextureLoader, "/cell.jpeg");

  // Optional but recommended for better look
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, 0]}>
      <planeGeometry args={[12, 12]} />
      <meshStandardMaterial
        map={texture}
        side={DoubleSide}
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
}

function RoomLayout({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <Room />

      {/* Living furniture */}
      <Sofa position={[0, 0, -3]} />
      <Table position={[0, 0, -1]} />
      <Chair position={[1.4, 0, 0]} />
      <Chair position={[-1.4, 0, 0]} />

      {/* Extra features */}
      <DiningTable position={[2, 0, 2]} />
      <Bookshelf position={[-3, 0, 2]} />
      <Lamp position={[3, 0, -2]} />
      <Rug position={[0, 0.01, 0]} />
    </group>
  );
}

function DiningTable({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[2.5, 0.15, 1.4]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>

      {[
        [-1.1, 0.45, -0.6],
        [1.1, 0.45, -0.6],
        [-1.1, 0.45, 0.6],
        [1.1, 0.45, 0.6],
      ].map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.12, 0.9, 0.12]} />
          <meshStandardMaterial color="#5a3a1a" />
        </mesh>
      ))}

      {/* Chairs */}
      <Chair position={[0, 0, 1.2]} />
      <Chair position={[0, 0, -1.2]} />
      <Chair position={[1.6, 0, 0]} />
      <Chair position={[-1.6, 0, 0]} />
    </group>
  );
}
function Bookshelf({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.2, 3, 0.4]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>

      {[0.5, 1.2, 1.9].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <boxGeometry args={[1.1, 0.05, 0.35]} />
          <meshStandardMaterial color="#4e342e" />
        </mesh>
      ))}
    </group>
  );
}
function Lamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 2]} />
        <meshStandardMaterial color="#999" />
      </mesh>

      <mesh position={[0, 2.2, 0]}>
        <coneGeometry args={[0.4, 0.6, 32]} />
        <meshStandardMaterial color="#f5deb3" />
      </mesh>

      <pointLight position={[0, 2.3, 0]} intensity={0.8} />
    </group>
  );
}
function Rug({ position }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[4, 3]} />
      <meshStandardMaterial color="#c0392b" />
    </mesh>
  );
}

function ImageWall({
  position,
  rotation = [0, 0, 0],
  size = [12, 4],
  image = "/wall1.jpg",
}) {
  const texture = useLoader(TextureLoader, image);

  // Fix common orientation issues
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        map={texture}
        side={DoubleSide}
        roughness={0.85}
        metalness={0}
      />
    </mesh>
  );
}

/* ---------------- window ---------------- */
function Window({ position, rotation }) {
  const texture = useLoader(TextureLoader, "/win.png"); // put image in /public

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[2, 1.5]} /> {/* window size */}
      <meshStandardMaterial
        map={texture}
        transparent
        metalness={0.1}
        roughness={0.4}
      />
    </mesh>
  );
}

function Door({ position, rotation }) {
  const texture = useLoader(TextureLoader, "/Door.webp"); // public/door.png

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[1.9, 2]} /> {/* width, height */}
      <meshStandardMaterial
        map={texture}
        transparent
        side={DoubleSide}
        roughness={0.8}
        metalness={0}
      />
    </mesh>
  );
}

function Bed({ position }) {
  return (
    <group position={position}>
      {/* Mattress */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[3, 0.3, 2]} />
        <meshStandardMaterial color="#e6e6e6" />
      </mesh>

      {/* Bed frame */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[3.2, 0.2, 2.2]} />
        <meshStandardMaterial color="#5a3a1a" />
      </mesh>

      {/* Headboard */}
      <mesh position={[0, 1, -1]}>
        <boxGeometry args={[3.2, 1.2, 0.2]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>

      {/* Pillow Left */}
      <mesh position={[-0.7, 0.65, -0.5]}>
        <boxGeometry args={[0.8, 0.2, 0.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Pillow Right */}
      <mesh position={[0.7, 0.65, -0.5]}>
        <boxGeometry args={[0.8, 0.2, 0.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function BedsideTable({ position }) {
  return (
    <group position={position}>
      {/* Table top */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[0.7, 0.1, 0.7]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>

      {/* Table body */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.6, 0.5, 0.6]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>
    </group>
  );
}

function BedLamp({ position }) {
  return (
    <group position={position}>
      
      {/* Lamp stand */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6]} />
        <meshStandardMaterial color="#aaaaaa" />
      </mesh>

      {/* Lamp shade */}
      <mesh position={[0, 1.3, 0]}>
        <coneGeometry args={[0.25, 0.4, 32]} />
        <meshStandardMaterial color="#f5deb3" />
      </mesh>

      <pointLight position={[0, 1.3, 0]} intensity={0.6} />
    </group>
  );
}

/* ---------------- MAIN ---------------- */

export default function InteriorViewer() {
  const [activeView, setActiveView] = useState(null);
  const [isAutoMoving, setIsAutoMoving] = useState(false);
  const [roomDetails, setRoomDetails] = useState([]);
  const [formModal, setFormModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    date: "",
  });
  const location = useLocation();
  const { rooms, bookedRoom } = useUI();
  const { id } = useParams();
  const navigator = useNavigate();

  const roomID = location.state?.id;
  const floorNumber = location.state?.floorNumber;

  useEffect(() => {
    const roomDetails = rooms.find(
      (items) => String(items.id) === String(roomID),
    );
    setRoomDetails(roomDetails);
  }, [id]);

  // console.log("room id", floorNumber);

  const handleRoomBookedModal = () => {
    // setFormModal(!formModal);
    navigator("/Booking", { state: { id: roomDetails?.id, floorNumber } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    bookedRoom(roomDetails.id);
  };

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      <Canvas dpr={1}>
        {/* 1️⃣ Camera */}
        <PerspectiveCamera
          makeDefault
          position={[0, 1.6, 3]}
          fov={65}
          near={0.1}
          far={50}
        />
        {/* 2️⃣ User control */}
        <OrbitControls
          enabled={!isAutoMoving}
          enablePan={false}
          enableZoom
          minDistance={2}
          maxDistance={10}
          /* lock vertical */
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
          /* 🔑 FIX: dynamic azimuth */
          minAzimuthAngle={-Infinity}
          maxAzimuthAngle={Infinity}
          target={[0, 1.6, 0]}
        />

        {/* 3️⃣ AUTO camera animation (HERE 👇) */}
        {isAutoMoving && (
          <CameraController
            target={activeView}
            onFinish={() => {
              setIsAutoMoving(false);
              setActiveView(null);
            }}
          />
        )}

        {/* 4️⃣ Lights */}
        <ambientLight intensity={0.6} />
        <pointLight position={[0, 3, 0]} intensity={1} />

        {/* 5️⃣ Scene */}
        <Room />
        {/* <Sofa position={[0, 0, -3]} />
        <Table position={[0, 0, -1]} />
        <Chair position={[1.4, 0, 0]} />
        <Chair position={[-1.4, 0, 0]} /> */}

        <Bed position={[0, 0, -2]} />

        {/* <BedsideTable position={[2, 0, -2]} />
        <BedsideTable position={[-2, 0, -2]} /> */}

        <BedLamp position={[2, 0, -2]} />

        {/* 6️⃣ Viewpoints (trigger auto move) */}
        {VIEWPOINTS.map((vp) => (
          <ViewPoint
            key={vp.id}
            position={vp.pos}
            color={vp.color}
            onClick={() => {
              if (vp.navigate) {
                navigator(-1);
              } else {
                setActiveView(vp);
                setIsAutoMoving(true);
              }
            }}
          />
        ))}
      </Canvas>

      {roomDetails && (
        <div className="absolute top-8 left-8 z-10 p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl max-w-sm">
          {/* Room Type Badge */}

          {/* Main Title */}
          <h1 className="text-3xl font-extrabold text-white leading-tight mb-2">
            3D View
          </h1>
          <span className="inline-block px-3 py-1 mb-3 text-[10px] font-bold tracking-widest text-blue-100 uppercase bg-blue-600/30 rounded-full">
            {floorNumber}Floor • {roomDetails.type}
          </span>

          {/* Price & Features Row */}
          <div className="flex items-center gap-4 mb-6">
            <div className="text-white">
              <span className="text-2xl font-black">₹{roomDetails.price}</span>
              <span className="text-blue-100 text-xs ml-1">/mo</span>
            </div>
            <div className="h-4 w-1 bg-white/20"></div>
            <div className="text-blue-100 text-xs font-medium">
              {roomDetails.sideView ? "🌅 City View" : "🏡 Garden View"}
            </div>
          </div>

          {/* Action Button */}
          {!formModal ? (
            /* Initial Call to Action Button */
            <button
              onClick={handleRoomBookedModal}
              className={`w-full py-4 rounded-xl font-bold transition-all duration-300 shadow-lg flex items-center justify-center gap-2 ${
                roomDetails.isBooked
                  ? "bg-slate-500/50 text-slate-300 cursor-not-allowed"
                  : "bg-white text-blue-600 hover:bg-blue-50 hover:scale-[1.02] active:scale-95 shadow-blue-900/20"
              }`}
              disabled={roomDetails.isBooked}
            >
              {roomDetails.isBooked ? "Currently Booked" : "Book Visit"}
              {!roomDetails.isBooked && <span className="text-xl">→</span>}
            </button>
          ) : (
            /* The Modern Booking Form */
            <form
              onSubmit={handleSubmit}
              className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300"
            >
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-blue-100 uppercase ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-blue-100 uppercase ml-1">
                  Mobile No:
                </label>
                <input
                  type="number"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="+91"
                  className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-blue-100 uppercase ml-1">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="1234@gmail.com"
                  className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-blue-100 uppercase ml-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50 scheme-dark"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleRoomBookedModal}
                  className="flex-1 py-3 rounded-lg font-semibold bg-transparent border border-white/30 text-white hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!form.name || !form.email || !form.mobile}
                  className={`flex-1 py-3 rounded-lg font-bold shadow-lg transition-all 
    ${
      !form.name || !form.email || !form.mobile
        ? "bg-white/10 text-white/30 cursor-not-allowed border border-white/10 shadow-none"
        : "bg-white text-blue-600 hover:bg-blue-50 hover:scale-[1.02] active:scale-95 shadow-blue-900/20"
    }`}
                >
                  Confirm
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
