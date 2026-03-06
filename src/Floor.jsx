import * as THREE from "three";
import { useState } from "react";
import { useUI } from "./context/AuthContext";
import { Text } from "@react-three/drei";
import RoomDetailsModal from "./RoomDetailsModal";

/* ===============================
   Thick Room Border (≈ width 5)
   =============================== */
function RoomBorder({ size, visible, active }) {
  if (!visible || !active) return null;

  const layers = 5;
  const step = 0.004;

  return (
    <>
      {Array.from({ length: layers }).map((_, i) => (
        <lineSegments
          key={i}
          scale={[1.01 + i * step, 1.01 + i * step, 1.01 + i * step]}
        >
          <edgesGeometry args={[new THREE.BoxGeometry(...size)]} />
          <lineBasicMaterial color="#FFDF00" />
        </lineSegments>
      ))}
    </>
  );
}

/* ===============================
   BOOKED MARK (❌)
   =============================== */
function BookedMark() {
  return (
    <group position={[0, 0.3, 0.6]}>
      {/* background */}
      <mesh>
        <boxGeometry args={[1.4, 0.5, 0.01]} />
        <meshStandardMaterial color="red" />
      </mesh>

      {/* text */}
      <Text fontSize={0.32} color="white" anchorX="center" anchorY="middle">
        BOOKED
      </Text>
    </group>
  );
}

/* ===============================
   Floor Component
   =============================== */
export default function Floor({
  y,
  rooms,
  scrollValue,
  floorIndex,
  maxScrollValue,
  activeRoomId,
  setActiveRoomId,
}) {
  const isGround = floorIndex === 0;
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { filterRooms } = useUI();

  console.log("filterroom ", filterRooms)
  /* ---------- filter logic ---------- */
// Improved logic:
const isRoomMatched = (room) => {
  if (!filterRooms) return true;

  // If you are using a dropdown for BHK type:
  if (filterRooms === "1BHK" || filterRooms === "2BHK") {
    return room.type === filterRooms;
  }

  // If you are checking for Side View specifically:
  if (filterRooms === "sideViewOnly") {
    return room.sideView === true;
  }

  return true;
};

  /* Small indicator point */
  const RoomPoint = ({ isBack = false }) => (
    <mesh
      position={[0, 0.5, isBack ? -0.08 : 0.09]}
      rotation={[Math.PI / 2, 0, Math.PI / 2]}
    >
      <cylinderGeometry args={[0.08, 0.08, 0.02, 3]} />
      <meshStandardMaterial emissive="white" emissiveIntensity={5} />
    </mesh>
  );

  return (
    <group position={[0, y, 0]}>
      {/* ===============================
          Main Floor
         =============================== */}
      <mesh>
        <boxGeometry args={[12, 3, 6]} />
        <meshStandardMaterial
          color={scrollValue < maxScrollValue ? "#454545" : "#fff0ff"}
        />
      </mesh>

      {/* Floor Border */}
      <lineSegments
        scale={[1.001, 1.001, 1.001]}
        visible={scrollValue < maxScrollValue}
      >
        <edgesGeometry args={[new THREE.BoxGeometry(12, 3, 6)]} />
        <lineBasicMaterial color="#FFDF00" />
      </lineSegments>

      {/* ===============================
          Front Rooms
         ================================ */}
      <group position={[0, 0, 3.05]}>
        {rooms.map((room, i) => {
          const x = i === 0 ? -3 : 3;
          const matched = isRoomMatched(room);
          const isActive = activeRoomId === room.id;

          return (
            <group
              key={room.id}
              position={[x, 0, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredRoom(room.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={(e) => {
                e.stopPropagation();
                setHoveredRoom(null);
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                setActiveRoomId(room.id);
              }}
            >
              {isActive && (
                <RoomDetailsModal room={room} side={i === 0 ? 2 : 1} onClose={() => setActiveRoomId(null)}
                
                    floorNumber={floorIndex + 1}/>
              )}
              {room.isBooked && <BookedMark />}

              {/* Room */}
              <mesh>
                <boxGeometry args={[1.6, 1.6, 0.12]} />
                <meshStandardMaterial color={matched ? "#fde047" : "#60a5fa"} />
              </mesh>

              {/* Filter Border */}
              <RoomBorder
                size={[1.6, 1.6, 0.12]}
                visible={scrollValue < maxScrollValue}
                active={matched}
              />

              {/* BOOKED MARK */}

              {scrollValue < maxScrollValue && <RoomPoint />}

              {/* Door */}
              <mesh position={[0, -0.4, 0.08]}>
                <boxGeometry args={[0.5, 0.8, 0.05]} />
                <meshStandardMaterial color="#8b4513" />
              </mesh>
            </group>
          );
        })}
      </group>
      {/* ===============================
          Back Rooms
         =============================== */}
      <group position={[0, 0, -3.05]}>
        {rooms.map((room, i) => {
          const x = i === 0 ? -3 : 3;
          const matched = isRoomMatched(room);

          return (
            <group key={`${room.id}-back`} position={[x, 0, 0]}>
              <mesh>
                <boxGeometry args={[1.6, 1.6, 0.12]} />
                <meshStandardMaterial color="#60a5fa" />
              </mesh>

              <RoomBorder
                size={[1.6, 1.6, 0.12]}
                visible={scrollValue < maxScrollValue}
                active={matched}
              />

              {selectedRoom === room.id && (
                <RoomDetailsModal
                  room={room}
                  side={i === 0 ? 1 : 2}
                  floorNumber={floorIndex + 1}
                  onClose={() => setSelectedRoom(null)} // Function to close
                />
              )}
              {scrollValue < maxScrollValue && <RoomPoint isBack />}

              <mesh position={[0, -0.4, -0.08]}>
                <boxGeometry args={[0.5, 0.8, 0.05]} />
                <meshStandardMaterial color="#8b4513" />
              </mesh>
            </group>
          );
        })}
      </group>
      {!isGround && (
        <group position={[0, -0.8, 3.9]}>
          {" "}
          {/* Balcony Floor */}{" "}
          <mesh>
            {" "}
            <boxGeometry args={[6, 0.4, 1.2]} />{" "}
            <meshStandardMaterial color="#e5e7eb" />{" "}
          </mesh>{" "}
          {/* Railing */}{" "}
          <group position={[0, 0.3, 0.5]}>
            {" "}
            <mesh position={[0, 0.5, 0]}>
              {" "}
              <boxGeometry args={[6, 0.09, 0.05]} />{" "}
              <meshStandardMaterial
                color={scrollValue < maxScrollValue ? "#FFDF00" : "black"}
              />{" "}
            </mesh>{" "}
            {[-2.8, -2, -1.2, -0.4, 0.4, 1.2, 2, 2.8].map((xPos, i) => (
              <mesh key={i} position={[xPos, 0.25, 0]}>
                {" "}
                <boxGeometry args={[0.05, 0.6, 0.05]} />{" "}
                <meshStandardMaterial
                  color={scrollValue < maxScrollValue ? "#FFDF00" : "black"}
                />{" "}
              </mesh>
            ))}{" "}
          </group>{" "}
        </group>
      )}
    </group>
  );
}
