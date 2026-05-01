import React from "react";
import abayaMobile from "../assets/IMG_4116mobile.PNG"
import abayaDesktop from "../assets/IMG_8061desktop.JPEG"


const Abaya = () => {
  return (
    <section className="w-full">
      {/* MOBILE IMAGE */}
      <div className="block md:hidden">
        <img
          src={abayaMobile}
          alt="Abaya Mobile"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* DESKTOP IMAGE */}
      <div className="hidden md:block">
        <img
          src={abayaDesktop}
          alt="Abaya Desktop"
          className="w-full h-[90vh] object-cover"
        />
      </div>
    </section>
  );
};

export default Abaya;
