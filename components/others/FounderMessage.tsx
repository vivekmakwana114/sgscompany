"use client";
import React from "react";
import Image from "next/image";

export default function FounderMessage() {
  return (
    <section className="w-full bg-dark-sec py-10 md:py-14 relative overflow-hidden">
      <div className=" px-4 md:px-10 relative z-10">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-10 mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex text-primary items-end mt-2">
              Leadership Message
              <Image
                src="/assets/icon/horizontal_black.svg"
                alt="line"
                width={40}
                height={40}
                className="ml-1 pb-1"
              />
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl font-bold text-black mb-6 leading-tight">
            A Message from Our Founder
          </h2>

          <p className="font-desc text-secondary text-base md:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
          <div className="relative w-full max-w-md rounded-md overflow-hidden shadow-lg min-h-[400px] h-full">
            <Image
              src="/assets/images/FounderImage.png"
              alt="Mr. Sanjay Rupala"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-full flex flex-col justify-center min-h-[400px] lg:min-h-full">
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: "url('/assets/icon/founder_bg.svg')",
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                opacity: 0.1,
                filter: "brightness(0.5)",
              }}
            />

            <div className="relative z-10">
              <div className="mb-8">
                <Image
                  src="/assets/icon/blackquote.svg"
                  alt="Quote"
                  width={60}
                  height={60}
                />
              </div>

              <blockquote className="font-heading text-xl md:text-2xl italic text-black leading-relaxed pb-6 md:pb-24">
                “At SGS & Company, we believe in more than just selling
                chemicals — we deliver reliability and partnership. Our goal is
                to help every client grow by ensuring access to the right
                chemical solutions, at the right time, with complete quality
                assurance.”
              </blockquote>

              <div>
                <h4 className="font-heading text-xl font-bold text-black">
                  Mr. Sanjay Rupala
                </h4>
                <p className="font-desc text-secondary text-sm pt-2 md:pt-6">
                  Founder & Director, SGS & Company
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
