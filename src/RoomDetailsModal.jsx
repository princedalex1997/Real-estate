import { Html } from "@react-three/drei";
import { useState } from "react";
import { useUI } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RoomDetailsModal({ room, side, onClose, floorNumber }) {
  const [formData, setFormData] = useState({ name: "", mobile: "", email: "" });
  const { rooms, bookedRoom } = useUI();
  const navigation = useNavigate()

  // logic to flip modal side so it doesn't go off-screen
  const xValue = side === 1 ? -4 : 4;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking requested for Room #${room.id}\nName: ${formData.name}`);
    bookedRoom(room.id);
    if (onClose) onClose(); 
  };

  const handleNavigate = ()=>{
    console.log("CLiked");
    
    if(room.type === "1BHK") navigation("/ONEBHK" , {state:{id :room?.id , floorNumber}})
    if(room.type === "2BHK") navigation("/TWOBHK" , {state:{id :room?.id , floorNumber}})
   
  }

//   console.log(rooms);
  return (
   <Html
  position={[xValue, 1.4, 0.6]}
  center
  distanceFactor={8}
  style={{ pointerEvents: "auto" , marginTop:570 }}
>
  <div
    className="relative flex flex-col justify-around items-center p-12 bg-neutral-950/98 text-white rounded-3xl border-2 border-yellow-400 shadow-[0_20px_60px_rgba(0,0,0,0.8)] font-sans "
    style={{ height: "800px", width: "900px" ,  }} // Keeping fixed dims for 3D scale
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
      <div className="bg-red-900 border border-red-500 text-white p-8 rounded-2xl text-[60px] font-bold animate-pulse">
        Already Booked !
      </div>
    ) : (
      <form
        onSubmit={handleSubmit}
        className="hidden  flex-col gap-10 w-[85%] text-[60px]"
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
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "5px",
  //   fontSize: "12px",
  color: "#bbb",
  fontWeight: "600",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #333",
  background: "#000",
  color: "#fff",
  outline: "none",
  boxSizing: "border-box",
};
