import React from "react";
import Home from "./Home";
import Navbar from "./components/Navbar";
import Apartment from "./Apartment";
import { Route, Routes } from "react-router-dom";
import RoomDetailsPage from "./context/RoomDetailsPage";
import ONEBHK from "./Room/ONEBHK";
import TWOBHK from "./Room/Second";
import Booking from "./Room/Booking";
import BedRoom from "./Room/BedRoom";

const App = () => {
  return (
    <>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roomDetails/:id" element={<RoomDetailsPage />} />
        <Route path="/ONEBHK" element={<ONEBHK />} />
        <Route path="/TWOBHK" element={<TWOBHK />} />
        <Route path="/Booking" element={<Booking />} />
        <Route path="/bedroom" element={<BedRoom />} />
      </Routes>
    </>
  );
};

export default App;
