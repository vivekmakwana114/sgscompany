"use client";
import React, { useState } from "react";
import Image from "next/image";

const achievements = [
  { id: 1, src: "/assets/icon/quality.svg", alt: "Certified Safe" }, 
  { id: 2, src: "/assets/icon/protective.svg", alt: "Protective Equipment" }, 
  { id: 3, src: "/assets/icon/iso_certified.svg", alt: "ISO 9001" }, 
  { id: 4, src: "/assets/icon/quality.svg", alt: "Quality Checked" }, 
  { id: 5, src: "/assets/icon/protective.svg", alt: "Protective Equipment" }, 
];

export default function CompanyValues() {
  const [openSection, setOpenSection] = useState<"mission" | "vision" | null>(
    "mission"
  );

  const toggleSection = (section: "mission" | "vision") => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <section className="w-full bg-dark-sec py-12 md:py-20">
      <div className="px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Company Overview
            </span>
            <div className="h-px w-10 bg-black/50"></div>
          </div>

          <h2 className="font-heading text-3xl md:text-5xl font-bold text-black mb-6 leading-tight">
            Driven by Purpose.
            <br />
            Guided by Values.
          </h2>

          <p className="font-desc text-secondary text-base md:text-lg leading-relaxed mb-10">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>

          <div>
            <h3 className="font-heading text-xl font-semibold text-black mb-6">
              Our Achievements
            </h3>
            <div className="flex flex-wrap gap-4 order-1">
              {achievements.map((item) => (
                <div
                  key={item.id}
                  className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-lg flex items-center justify-center p-2 shadow-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div
            className={`bg-white rounded-lg p-6 md:p-8 border transition-all duration-300 ${
              openSection === "mission"
                ? "border-primary shadow-md"
                : "border-transparent"
            }`}
          >
            <button
              onClick={() => toggleSection("mission")}
              className="w-full flex items-center justify-between mb-4 focus:outline-none"
            >
              <h3 className="font-heading text-2xl font-bold text-black">
                Mission
              </h3>
              <span className="text-2xl font-light text-black">
                {openSection === "mission" ? "−" : "+"}
              </span>
            </button>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                openSection === "mission"
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="font-desc text-secondary text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.
              </p>
            </div>
          </div>

          <div
            className={`bg-white rounded-lg p-6 md:p-8 border transition-all duration-300 ${
              openSection === "vision"
                ? "border-primary shadow-md"
                : "border-transparent"
            }`}
          >
            <button
              onClick={() => toggleSection("vision")}
              className="w-full flex items-center justify-between focus:outline-none"
            >
              <h3 className="font-heading text-2xl font-bold text-black">
                Vision
              </h3>
              <span className="text-2xl font-light text-black">
                {openSection === "vision" ? "−" : "+"}
              </span>
            </button>

            <div
              className={`transition-all duration-300 overflow-hidden ${
                openSection === "vision"
                  ? "max-h-[500px] opacity-100 mt-4"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="font-desc text-secondary text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
