"use client";
import React, { useState } from "react";
import Link from "next/link";
import routes from "@/app/routes";
import QuoteModal from "./QuoteModal";

export default function CallToAction() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>
      <section
        className="relative bg-gradient-to-r from-orange-500 to-orange-600 py-16 md:py-20 lg:py-24 overflow-hidden"
        style={{
          backgroundImage: "url('/assets/images/cta-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-orange-500/90"></div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="max-w-4xl">
            {/* Section Label */}
            <p className="text-sm md:text-base text-white/90 font-medium mb-3">
              Stay Connected With SGS & Company
            </p>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
              Looking for Reliable Chemical Supply Partners?
            </h2>

            {/* Subheading */}
            <p className="text-base md:text-lg text-white/95 mb-8 md:mb-10 max-w-3xl">
              Partner with SGS & Company for quality, trust, and on-time
              delivery across industries.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Get a Quote Button */}
              <button
                onClick={() => setIsQuoteModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get a Quote
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>

              {/* Explore Products Button */}
              <Link
                href={routes.products}
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg border-2 border-white transition-all duration-300"
              >
                Explore Products
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </section>

      {/* Quote Modal */}
      <QuoteModal
        open={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
