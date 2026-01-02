"use client";
import React from "react";
import Image from "next/image";

export default function Sustainability() {
  return (
    <section className="px-4 md:px-10 py-12 md:py-20 relative overflow-hidden">
      <div className="rounded-md">
        <Image
          src="/assets/images/green_bg.png"
          alt="Background"
          fill
          className="px-4 md:px-10 pt-14"
        />
      </div>

      <div className="px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center relative z-10">
        <div className="flex flex-col py-14">
          <div className="flex items-center gap-2">
            <span className="flex px-4 text-primary items-end mt-2">
              Building a Greener Future
              <Image
                src="/assets/icon/horizontal_black.svg"
                alt="line"
                width={40}
                height={40}
                className="ml-1 pb-1"
              />
            </span>
          </div>

          <h2 className="font-heading text-xl px-4 md:text-5xl font-bold text-black mb-4 leading-tight">
            Committed to Eco-Friendly Sustainability
          </h2>

          <p className="font-desc px-4 text-black/80 text-base md:text-lg leading-relaxed mb-6">
            At SGS & Company, we recognize that being among the leading chemical
            suppliers in India comes with environmental responsibility. True
            industrial progress must be sustainable. Every product we deliver
            and every process we optimize reflects our commitment to reducing
            environmental impact, promoting workplace safety, and encouraging
            responsible resource use across industries.
          </p>
        </div>
      </div>
    </section>
  );
}
