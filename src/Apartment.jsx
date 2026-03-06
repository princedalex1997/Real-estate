import { useState } from "react";
import Floor from "./Floor";
import { useUI } from "./context/AuthContext";

export default function Apartment() {
  const [activeRoomId, setActiveRoomId] = useState(null);
  const { scrollValue,rooms } = useUI();
  const floors = [];
  for (let i = 0; i < rooms.length; i += 2) {
    floors.push(rooms.slice(i, i + 2));
  }
  return (
   <group  >
      {floors.map((roomsOnFloor, i) => (
        <Floor
          key={i}
          y={i * 1.8}
          floorIndex={i}
          rooms={roomsOnFloor}
          scrollValue={scrollValue}
          maxScrollValue={80}
          activeRoomId={activeRoomId}
          setActiveRoomId={setActiveRoomId}
        />
      ))}
    </group>
  );
}