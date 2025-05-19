import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";

const bgColors = [
  "bg-[#880808]",
  "bg-[#0A4669]",
  "bg-[#953553]",
  "bg-[#006666]",
];

const HomeLayout = () => {
  const [bgClass, setBgClass] = useState(bgColors[0]);

  return (
    <>
      <header className={`transition-all duration-500 ${bgClass}`}>
        <Navbar bgClass={bgClass} />
      </header>
      <main>
        <Outlet context={{ setBgClass, bgClass }} />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default HomeLayout;
