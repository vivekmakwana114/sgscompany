"use client";
import React, { useState } from "react";
import Link from "next/link";
import routes from "@/app/routes";
import QuoteModal from "../common/QuoteModal";
import Image from "next/image";

export default function CallToAction() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>
      <section className="py-10 md:py-8 lg:py-8">
        <div className="px-4 md:px-10">
          <div
            className="relative  py-5 md:py-20 lg:py-24 overflow-hidden rounded-md"
            style={{
              backgroundImage: "url('/assets/icon/cta_bg.svg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundBlendMode: "overlay",
            }}
          >
            <div className="px-6 md:px-15 relative z-10">
              <div className="max-w-2xl">
                <p className="font-body text-sm md:text-base text-white/90 font-medium mb-3">
                  Stay Connected With SGS & Company
                </p>

                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white pb-4 md:pb-3">
                 Looking for Reliable Chemical Suppliers in India?
                </h2>

                <p className="font-body text-base md:text-lg text-white/95 pb-4 md:pb-6 max-w-3xl">
                  As one of the top chemical suppliers in India with over 10+ years of experience, we have the inventory, expertise, and network to meet your requirements. Partner with us.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setIsQuoteModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 bg-black hover:bg-black/50 text-white font-medium px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <span className="flex items-center gap-2">
                      Request a Quote
                      <span className="flex">
                        <Image
                          src="/assets/icon/arrowRight.svg"
                          width={30}
                          height={30}
                          alt="arrow"
                        />
                      </span>
                    </span>
                  </button>

                  <Link
                    href={routes.products}
                    className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-black font-medium px-8 py-4 rounded-lg border-2 border-black transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      Explore Products
                      <span className="flex">
                        <Image
                          src="/assets/icon/explore_products.svg"
                          width={30}
                          height={30}
                          alt="arrow"
                          style={{ filter: "brightness(0)" }}
                        />
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal
        open={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
