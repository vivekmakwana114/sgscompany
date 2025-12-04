"use client";
import Image from "next/image";
import React from "react";

const Partnership = () => {
  return (
    <section className="py-16 bg-art-board">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-12">
          <h3 className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Authorized Partnerships
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-secondary max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            We are proud authorized dealers of Reliance Industries, GNFC, and
            GACL, delivering top-quality chemicals to sectors including
            construction, agriculture, laminates, and industrial manufacturing.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 md:gap-6 max-w-5xl mx-auto">
          <div className="w-full md:w-[600px] bg-white border border-border rounded-lg p-4 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center justify-center h-28 md:h-40">
            <div className="text-center w-full h-full flex items-center justify-center">
              <Image
                src="/assets/images/reliance_logo.svg"
                alt="Reliance"
                width={120}
                height={120}
                className="w-auto h-12 md:h-auto object-contain"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 md:gap-6 w-full">
            <div className="bg-white border border-border rounded-lg p-2 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center justify-center h-20 md:h-32">
              <div className="text-center w-full h-full flex items-center justify-center">
                <Image
                  src="/assets/images/gacl_logo.svg"
                  alt="GACL"
                  width={90}
                  height={90}
                  className="w-auto h-8 md:h-auto object-contain"
                />
              </div>
            </div>

            <div className="bg-white border border-border rounded-lg p-2 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center justify-center h-20 md:h-32">
              <div className="text-center w-full h-full flex items-center justify-center">
                <Image
                  src="/assets/images/ghcl_logo.svg"
                  alt="GHCL"
                  width={80}
                  height={80}
                  className="w-auto h-8 md:h-auto object-contain"
                />
              </div>
            </div>

            <div className="bg-white border border-border rounded-lg p-2 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex items-center justify-center h-20 md:h-32">
              <div className="text-center w-full h-full flex items-center justify-center">
                <Image
                  src="/assets/images/gnfc_logo.svg"
                  alt="GNFC"
                  width={200}
                  height={200}
                  className="w-auto h-10 md:h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnership;
