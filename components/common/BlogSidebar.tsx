"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";


export default function BlogSidebar() {
  return (
    <div className="space-y-8 w-full lg:w-[315px] lg:h-[500px]">
      {/* Share Article Section */}
      <div className="bg-dark-sec border border-border p-6 rounded-2xl">
        <h3 className="tex-sm font-bold text-gray-900 mb-4">Share Article</h3>
        <div className="flex gap-3">
          <Link href="https://www.linkedin.com/">
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 hover:cursor-pointer transition-colors">
            <Image
              src="/assets/icon/linkedin.svg"
              alt="LinkedIn"
              width={40}
              height={40}
            />
          </button>
          </Link>
          <Link href="https://www.facebook.com/">
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 hover:cursor-pointer transition-colors">
            <Image
              src="/assets/icon/facebook_1.svg"
              alt="Facebook"
              width={40}
              height={40}
            />
          </button>
          </Link>
          <Link href="https://www.instagram.com/">
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 hover:cursor-pointer transition-colors">
            <Image
              src="/assets/icon/instagram_1.svg"
              alt="Instagram"
              width={40}
              height={40}
            />
          </button>
          </Link>
          <Link href="https://www.x.com/">
          <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 hover:cursor-pointer transition-colors">
            <Image src="/assets/icon/x_1.svg" alt="X" width={40} height={40} />
          </button>
          </Link>
        </div>
      </div>

      {/* CTA Card */}
      <div className="bg-black text-white p-6 rounded-2xl text-left">
        <h3 className="text-xl font-bold mb-4">
          Need Trusted Chemical Solutions for Your Industry?
        </h3>
        <p className="text-gray-400 text-sm mb-6">
          Partner with SGS for premium biodegradable and high-performance
          chemicals delivered with expertise.
        </p>
        <Link href="/products">
          <button className="flex w-full items-center justify-center hover:cursor-pointer bg-primary text-white p-4 py-3 rounded-lg  hover:bg-primary/90 transition-colors mb-3">
            <span className="flex items-center gap-2">
              View More Products
              <span className="flex">
                <Image
                  src="/assets/icon/arrowRight.svg"
                  width={20}
                  height={20}
                  alt="arrow"
                />
              </span>
            </span>
          </button>
        </Link>
        <Link href="/industries">
          <button className="flex w-full items-center justify-center bg-transparent border border-primary text-primary py-3 rounded-lg hover:cursor-pointer hover:bg-white/30 transition-colors">
            Explore Applications
          </button>
        </Link>
      </div>
    </div>
  );
}
