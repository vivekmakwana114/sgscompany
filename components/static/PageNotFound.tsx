import React from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

function PageNotFound() {
  return (
    <div className="flex flex-col md:flex-row md:justify-center md:items-center min-h-screen px-6 md:px-20 bg-white pt-16 py-10 md:pt-20">
      {/* Left Section - Illustration (shows first on mobile) */}
      <div className="flex justify-center items-center md:w-1/2 mb-8 md:mb-0 relative order-1 md:order-1">
        {/* Background circle */}
        <div className="absolute inset-0 flex justify-center items-center">
          <Image
            src="/assets/icon/error_bg.svg"
            alt="Background"
            width={400}
            height={400}
            className="object-contain w-full max-w-[280px] md:max-w-[400px] opacity-100"
          />
        </div>
        {/* Main illustration */}
        <Image
          src="/assets/icon/searching_error.svg"
          alt="Searching Illustration"
          width={350}
          height={350}
          priority
          className="object-contain w-full max-w-[250px] md:w-[450px] md:h-[450px] h-[250px] relative z-10"
        />
      </div>

      {/* Right Section - 404 Error and Button */}
      <div className="flex flex-col items-center md:items-center md:w-1/2 order-2 md:order-2">
        {/* 404 Error Image (shows second on mobile) */}
        <div className="mb-6">
          <Image
            src="/assets/icon/404.svg"
            alt="404 Error"
            width={350}
            height={350}
            priority
            className="object-contain w-full max-w-[280px] md:max-w-[350px] h-auto"
          />
        </div>

        {/* Button (shows third on mobile) */}
        <Link href={routes?.home}>
          <button className="flex items-center gap-2 px-6 py-3 rounded-md bg-primary hover:bg-primary/80 text-white font-medium transition-all duration-300">
            <Image
              src="/assets/icon/arrowRight.svg"
              alt="Back arrow"
              width={16}
              height={16}
              className="rotate-180"
            />
            <span className="whitespace-nowrap">Back to Home</span>
          </button>
        </Link>
      </div>
    </div>
  );
}

export default PageNotFound;
