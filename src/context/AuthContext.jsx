import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const apartmentRooms = [
  { id: 1, isBooked: false, type: "1BHK", sideView: true, price: 18000 },
  { id: 2, isBooked: true, type: "2BHK", sideView: false, price: 26000 },
  { id: 3, isBooked: false, type: "1BHK", sideView: true, price: 18500 },
  { id: 4, isBooked: true, type: "1BHK", sideView: false, price: 17000 },
  { id: 5, isBooked: false, type: "2BHK", sideView: true, price: 29000 },
  { id: 6, isBooked: true, type: "2BHK", sideView: false, price: 27500 },
  { id: 7, isBooked: false, type: "1BHK", sideView: true, price: 18500 },
  { id: 8, isBooked: false, type: "2BHK", sideView: false, price: 27000 },
  { id: 9, isBooked: true, type: "1BHK", sideView: true, price: 19500 },
  { id: 10, isBooked: false, type: "2BHK", sideView: true, price: 30000 },

  { id: 11, isBooked: true, type: "1BHK", sideView: false, price: 17500 },
  { id: 12, isBooked: false, type: "2BHK", sideView: true, price: 28000 },
  { id: 13, isBooked: true, type: "2BHK", sideView: false, price: 29500 },
  { id: 14, isBooked: false, type: "1BHK", sideView: true, price: 19000 },
  { id: 15, isBooked: true, type: "2BHK", sideView: false, price: 26500 },
  { id: 16, isBooked: false, type: "1BHK", sideView: true, price: 20000 },
  { id: 17, isBooked: false, type: "1BHK", sideView: false, price: 18000 },
  { id: 18, isBooked: true, type: "2BHK", sideView: true, price: 31000 },
  { id: 19, isBooked: false, type: "1BHK", sideView: false, price: 19500 },
  { id: 20, isBooked: true, type: "2BHK", sideView: true, price: 32000 },
];

export function AuthProvider({ children }) {
  const [fontSize, setFontSize] = useState(14); // number
  const [scrollValue, setScollValue] = useState(100);
  const [opacity, setOpacity] = useState(1); // 0 → 1
  const [items, setItems] = useState([]); // array list
  const [rooms, setRooms] = useState(() => {
    const roomList = localStorage.getItem("rooms");
    return roomList ? JSON.parse(roomList) : [...apartmentRooms];
  });
  const [filterRooms, setFilterRooms] = useState("");
  useEffect(() => {
    localStorage.setItem("rooms", JSON.stringify(apartmentRooms));
  }, [rooms]);

  const addItem = (item) => {
    setItems((prev) => [...prev, item]);
  };
  // console.log("FIlter is" , filterRooms)

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const bookedRoom = (id) => {
    const updatedList = rooms.map((item) => {
      if (item.id === id) {
        return { ...item, isBooked: true };
      }
      return item;
    });
    setRooms(updatedList);
    localStorage.setItem("rooms", JSON.stringify(updatedList));
  };

  const value = {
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
    filterRooms,
    setFilterRooms,
    bookedRoom,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useUI() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useUI must be used inside AuthProvider");
  }
  return context;
}
