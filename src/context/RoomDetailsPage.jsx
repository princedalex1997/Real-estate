import React from "react";
import { useNavigate, useParams } from "react-router-dom";
// Important: Ensure these paths and image assets exist in your project
import bhk from "../assets/1bhk.jpg";
import Tbhk from "../assets/2bhk.jpg";

const RoomDetailsPage = () => {
  const { id } = useParams();
  const navigation = useNavigate();

  const handleNavigate = (type) => {
    if (type === 99) navigation("/ONEBHK" , {state:{id}});
    if (type === 90) navigation("/TWOBHK",{state:{id}});
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-blue-400 via-blue-500 to-blue-600 flex flex-col justify-center items-center p-6">
      {/* Content Container (Constrained width for modern look) */}
      <div className="max-w-5xl w-full text-center">
        {/* Header Section */}
        {/* Text color changed to white for contrast against blue */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">
          Select Your Room
        </h1>
        <p className="text-blue-100 text-lg mb-12 max-w-lg mx-auto">
          Choose the configuration that best fits your lifestyle.
        </p>

        {/* Selection Cards (Flex container, stacks on mobile) */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          {/* Card Component Structure (reused for both options) */}
          {[
            { id: 99, title: "1 BHK", img: bhk },
            { id: 90, title: "2 BHK", img: Tbhk },
          ].map((room) => (
            <div
              key={room.id}
              onClick={() => handleNavigate(room.id)}
             
              className="group cursor-pointer bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-white/50 w-full max-w-sm"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative overflow-hidden aspect-4/3">
                <img
                  src={room.img}
                  alt={room.title}
                  /* object-cover is crucial for uniform image sizing */
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle dark overlay that disappears on hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>

              {/* Text Area */}
              <div className="p-8 text-left">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold mb-2">
                  Featured Listing
                </span>
                <h2 className="text-3xl font-bold text-slate-900 mb-1">
                  {room.title}
                </h2>
                <p className="text-slate-600 mb-4 text-sm">
                  Comfortable living space with modern amenities.
                </p>
                <button className="inline-flex items-center gap-2 font-semibold text-blue-600 group-hover:gap-3 transition-all">
                  View Details <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomDetailsPage;
