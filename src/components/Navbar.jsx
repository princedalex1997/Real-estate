import { useState } from "react";
import { useUI } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [activeFilter, setActiveFilter] = useState(null);
  const { filterRooms, setFilterRooms } = useUI();
  const navigation = useNavigate();

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setFilterRooms(filter);
    // console.log("FIlter is" , filter)
    // alert(`You clicked: ${filter}`);
  };

  const handleNavigate = (type) => {
    if (type === 1) navigation("/ONEBHK");
    if (type === 2) navigation("/TWOBHK");
  };


  return (
    <nav className="  bg-transparent">
      <div className="w-screen  px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Company Name */}
          <div className="flex shrink-0">
            <span className="text-2xl font-bold text-blue-600">Innomorph</span>
          </div>

          {/* Room Filter Dropdown */}

          {/* Filter Options */}
          <div className="flex space-x-6 p-4">
            <div className="flex flex-row justify-center items-center gap-5">
              <button
                onClick={() => handleNavigate(1)}
                className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium transition-all duration-300 hover:bg-white/30 hover:scale-105 active:scale-95 shadow-lg"
              >
                3D View for 1BHK
              </button>

              <button
                onClick={() => handleNavigate(2)}
                className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium transition-all duration-300 hover:bg-white/30 hover:scale-105 active:scale-95 shadow-lg"
              >
                3D View for 2BHK
              </button>
            </div>

            <div className="relative">
              <select
                onChange={(e) => handleFilterClick(e.target.value)}
                className="appearance-none cursor-pointer px-4 py-2 pr-10 rounded-lg text-sm font-medium 
               bg-white/10 backdrop-blur-lg border border-white/20 text-white
               outline-none transition-all duration-300
               hover:bg-white/20 focus:ring-2 focus:ring-blue-400/50"
              >
                <option value="" className="bg-slate-800 text-white">
                  Select Room Type
                </option>
                <option value="sideViewOnly" className="bg-slate-800 text-white">
                  Side View
                </option>
                <option value="1BHK" className="bg-slate-800 text-white">
                  1BHK Apartment
                </option>
                <option value="2BHK" className="bg-slate-800 text-white">
                  2BHK Apartment
                </option>
              </select>

              {/* Custom Arrow Icon since 'appearance-none' hides the default one */}
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-white/60">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
