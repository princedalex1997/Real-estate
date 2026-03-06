import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useUI } from "../context/AuthContext";
import { FaWhatsapp, FaRegHeart, FaHeart, FaShareAlt } from "react-icons/fa"; // Install react-icons
import bg1 from "../assets/bg1.jpeg"
import bg2 from "../assets/bg2.jpg"

const Booking = () => {
  const location = useLocation();
  const { rooms } = useUI();
  const [roomDetails, setRoomDetails] = useState(null);
  const [emiAmount, setEmiAmount] = useState(0);
  const [months, setMonths] = useState(12);
  const [downPayment, setDownPayment] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [visitDate, setVisitDate] = useState("");
  const [paymentType, setPaymentType] = useState("monthly");
  const [showBookModalForm, setShowBookModalForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    remakrs: "",
    time: "10:00 AM",
  });
  const roomID = location.state?.id;
  const floorNumber = location.state?.floorNumber || "Not Specified";

  useEffect(() => {
    const details = rooms.find((item) => String(item.id) === String(roomID));
    setRoomDetails(details);
    if (details) setDownPayment(Math.round(details.price * 0.2)); // Default 20% down
  }, [roomID, rooms]);

  const calculateEMI = (principal, rate = 8.5, tenureMonths) => {
    const loanAmount = principal - downPayment;
    if (loanAmount <= 0) return setEmiAmount(0);

    const monthlyRate = rate / 100 / 12;
    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1);

    // If "yearly" is selected, we show the total cost for 12 months
    const finalAmount = paymentType === "yearly" ? emi * 12 : emi;
    setEmiAmount(Math.round(finalAmount));
  };

  useEffect(() => {
    if (roomDetails?.price) {
      calculateEMI(roomDetails.price, 8.5, months);
    }
  }, [months, downPayment, roomDetails, paymentType]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: roomDetails?.name, url: window.location.href });
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    alert(
      `Success! Visit for ${roomDetails.name} scheduled for ${formData.date} at ${formData.time}`,
    );
    setShowBookModalForm(false);
  };

  if (!roomDetails)
    return (
      <div className="text-white p-10 flex justify-center items-center ">
        Loading Room Details...
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 font-sans w-screen">
      {/* 1. Glass Card Container */}
      <div className="w-fit mx-auto bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
        {/* Header Section */}
        <div className="relative h-64  bg-linear-to-r from-blue-600 to-indigo-800 p-8 flex flex-col justify-end">
        <img
                src={
                roomDetails.type ==="1BHK" ?  bg1 : bg2 ||
                  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800"
                }
                alt="Property Preview"
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              />
           
          <div className="absolute top-4 right-4 flex gap-3">
            <button
              onClick={handleShare}
              className="p-3 bg-white/20 rounded-full hover:bg-white/40"
            >
              <FaShareAlt />
            </button>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="p-3 bg-white/20 rounded-full hover:bg-white/40"
            >
              {isWishlisted ? (
                <FaHeart className="text-red-500" />
              ) : (
                <FaRegHeart />
              )}
            </button>
          </div>
          <div className="relative z-10 px-4">
                

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="bg-blue-500/80 backdrop-blur-md px-2 py-0.5 rounded  font-bold text-white uppercase tracking-tighter">
                    {roomDetails.type}
                  </span>
                  <span className="bg-blue-500/80 backdrop-blur-md px-2 py-0.5 rounded  font-bold text-white uppercase tracking-tighter">
                    Floor {floorNumber} 
                  </span>
                  <span className="bg-blue-500/80 backdrop-blur-md px-2 py-0.5 rounded  font-bold text-white uppercase tracking-tighter">
                     • ₹{roomDetails.price.toLocaleString()}
                  </span>
                </div>
              </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Left: Financials */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b border-white/10 pb-2">
              Pricing & EMI
            </h3>

            <div className="flex justify-between items-center">
              <span>Property Price</span>
              <span className="text-2xl font-bold text-green-400">
                ₹{roomDetails.price.toLocaleString()}
              </span>
            </div>

            <div className="space-y-4 bg-white/5 p-4 rounded-xl">
              <label className="block text-sm opacity-70">
                Down Payment (₹)
              </label>
              <input
                type="range"
                min="0"
                max={roomDetails.price}
                step="10000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-xs">
                <span>Min: ₹0</span>
                <span className="font-bold text-blue-300">
                  ₹{downPayment.toLocaleString()}
                </span>
              </div>

              <label className="block text-sm opacity-70">
                Tenure: {months} Months
              </label>
              <div className="relative group w-full">
                {/* Label for accessibility/UI flow */}
                <label className="block text-[10px] uppercase tracking-[0.2em] text-blue-400 mb-2 ml-1 font-bold opacity-80">
                  Select Tenure
                </label>

                <div className="relative">
                  <select
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="w-full appearance-none cursor-pointer
                 bg-white/5 backdrop-blur-md 
                 border border-white/10 rounded-xl 
                 p-4 pr-12 outline-none text-sm font-medium
                 transition-all duration-300
                 hover:bg-white/10 hover:border-white/30
                 focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50
                 text-white shadow-inner"
                  >
                    {[12, 24, 36, 48, 60].map((m) => (
                      <option
                        key={m}
                        value={m}
                        className="bg-slate-900 text-white py-4"
                      >
                        {m} Months ({m / 12} {m / 12 === 1 ? "Year" : "Years"})
                      </option>
                    ))}
                  </select>

                  {/* Custom Modern Arrow Icon */}
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none transition-transform group-hover:translate-y-0.5">
                    <svg
                      className="w-4 h-4 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>

                {/* Subtle bottom glow effect */}
                <div className="absolute -bottom-1 left-4 right-4 h-1 bg-linear-t-to-r from-transparent via-blue-500/20 to-transparent blur-sm"></div>
              </div>
            </div>

            <div className="p-4 bg-blue-600/20 rounded-xl border border-blue-500/30">
              <p className="text-sm opacity-80">Estimated Monthly EMI</p>
              <p className="text-3xl font-bold">
                ₹{emiAmount.toLocaleString()}
                <span className="text-sm font-normal">/mo</span>
              </p>
            </div>
          </div>

          {/* Right: Booking Actions */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold border-b border-white/10 pb-2">
              Take Action
            </h3>

            <button
              onClick={() => setShowBookModalForm(true)}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 
             rounded-2xl font-extrabold tracking-wide text-sm
             transition-all duration-300 transform hover:-translate-y-1
             shadow-lg shadow-emerald-900/40 border border-emerald-400/20"
            >
              Reserve Luxury Suite
            </button>
            <button
              onClick={() => setShowScheduleModal(true)}
              className="w-full py-4 bg-blue-500 hover:bg-blue-400 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
            >
              Schedule Physical Visit
            </button>

            <a
              href={`https://wa.me/+918281879986?text=Interested in ${roomDetails.name}`}
              className="w-full py-4 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold transition-all"
            >
              <FaWhatsapp className="text-xl" /> Chat with us
            </a>

            <div className="bg-white/5 p-4 rounded-xl text-sm leading-relaxed opacity-70">
              <p>✔ Verified Property</p>
              <p>✔ 24/7 Power Backup</p>
              <p>✔ Smart Home Ready</p>
            </div>
          </div>
        </div>
      </div>

      {/*Show Book  Modern Modal */}
      {showBookModalForm && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-100 p-4 transition-all animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl relative">
            {/* Decorative Header */}
            <div className="relative h-44 flex flex-col justify-center items-center text-center overflow-hidden rounded-t-[2.5rem]">
              {/* 1. Background Image Layer */}
               <img
                src={
                roomDetails.type ==="1BHK" ?  bg1 : bg2 ||
                  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800"
                }
                alt="Property Preview"
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              />

              {/* 2. Dual-Layer Overlay (Gradient + Blur) */}
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/20 to-transparent" />

              {/* 3. Your SVG Pattern (Kept for texture) */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg width="100%" height="100%">
                  <pattern
                    id="pattern-header"
                    x="0"
                    y="0"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" fill="white" />
                  </pattern>
                  <rect
                    width="100%"
                    height="100%"
                    fill="url(#pattern-header)"
                  />
                </svg>
              </div>

              {/* 4. Text Content */}
              <div className="relative z-10 px-4">
                <h2 className="text-3xl font-black text-white drop-shadow-2xl tracking-tight">
                  Reserve Your Visit
                </h2>

                <div className="mt-2 flex items-center justify-center gap-3">
                  <span className="bg-blue-500/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-tighter">
                    {roomDetails.type}
                  </span>
                  <p className="text-blue-100 text-sm font-medium drop-shadow-md">
                    Floor {floorNumber} • ₹{roomDetails.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleFinalSubmit} className="p-8 space-y-5">
              {/* Contact Section */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Email
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="John Doe"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Phone Number
                    </label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Remarks
                    </label>
                    <input
                      required
                      name="remakrs"
                      type="text"
                      placeholder="any remakrs"
                      value={formData.remakrs}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowBookModalForm(false)}
                  className="flex-1 py-4 rounded-2xl bg-white/5 hover:bg-white/10 font-medium transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 font-bold transition-all shadow-lg shadow-blue-600/20 text-sm"
                >
                  Confirm Reservation
                </button>
              </div>

              <p className="text-[10px] text-center text-white/30 italic">
                *A representative will call you within 24 hours to confirm.
              </p>
            </form>
          </div>
        </div>
      )}
      {/* Modern Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-100 p-4 transition-all animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl relative">
            {/* Decorative Header */}
            <div className="bg-blue-600 p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <svg width="100%" height="100%">
                  <pattern
                    id="pattern"
                    x="0"
                    y="0"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" fill="white" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#pattern)" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white relative z-10">
                Reserve Your Visit
              </h2>
              <p className="text-blue-100 text-sm opacity-80 relative z-10">
                {roomDetails.type} • Floor {floorNumber} • $
                {roomDetails.price.toLocaleString()}
              </p>
            </div>

            <form onSubmit={handleFinalSubmit} className="p-8 space-y-5">
              {/* Contact Section */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Full Name
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Email
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="John Doe"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Phone Number
                    </label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                      Remarks
                    </label>
                    <input
                      required
                      name="remakrs"
                      type="text"
                      placeholder="any remakrs"
                      value={formData.remakrs}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all placeholder:opacity-30"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                    Preferred Date
                  </label>
                  <input
                    required
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-blue-500 transition-all color-scheme-dark"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-blue-400 font-bold ml-1">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["10:00 AM", "02:00 PM", "05:00 PM"].map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setFormData({ ...formData, time })}
                        className={`py-2 text-xs rounded-xl border transition-all ${formData.time === time ? "bg-blue-600 border-blue-500 text-white" : "bg-white/5 border-white/10 text-white/60 hover:border-white/30"}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-4 rounded-2xl bg-white/5 hover:bg-white/10 font-medium transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 font-bold transition-all shadow-lg shadow-blue-600/20 text-sm"
                >
                  Schedule Physical Visit
                </button>
              </div>

              <p className="text-[10px] text-center text-white/30 italic">
                *A representative will call you within 24 hours to confirm.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
