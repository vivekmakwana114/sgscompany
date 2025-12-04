"use client";
import React, { useState } from "react";
import Image from "next/image";
import QuoteModal from "../common/QuoteModal";

export default function CallToAction2() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-black py-10 px-4 md:px-10 md:py-20 lg:py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "url('/assets/icon/cta_bg_2.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
            filter: "brightness(100)",
          }}
        ></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="font-heading text-xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Need Bulk Chemicals or
              <br />
              Custom Formulations?
            </h2>
            <p className="font-body text-gray-300 text-md max-w-xl">
              Get in touch with our experts for tailored quotations, product
              details, and delivery timelines.
            </p>
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-primary hover:bg-primary/80 text-white font-medium px-6 py-4 rounded-md transition-all duration-300 flex items-center justify-center w-full md:w-auto gap-2 mt-4"
            >
              Get a Quote
              <Image
                src="/assets/icon/arrowRight.svg"
                width={24}
                height={24}
                alt="arrow"
                className="brightness-0 invert"
              />
            </button>
          </div>
        </div>
      </section>

      <QuoteModal
        open={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
