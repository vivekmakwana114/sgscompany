import React from "react";
import Image from "next/image";
import Link from "next/link";


function PageNotFound() {
  return (
    <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-center md:min-h-screen px-10 md:px-20 bg-white">
      {/* Left Section */}
      <div className="flex flex-col items-center md:gap-4 text-left md:w-1/2 my-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#E65100]">
          Oops!
        </h2>
        <h1 className="text-7xl md:text-9xl font-extrabold text-black">404</h1>
        <p className="text-2xl md:text-3xl font-semibold text-gray-800 whitespace-nowrap">
          Page Not Found
        </p>

        <Link href="/">
          <button className="mt-6 flex items-center gap-2 px-6 py-3 rounded-md bg-[#E65100] hover:bg-orange-600 text-white font-medium transition-all duration-300">
            <span className=" whitespace-nowrap">Back to Home</span>
          </button>
        </Link>
      </div>

      {/* Right Section (Image) */}
      <div className="mt-40 md:mt-0 md:w-1/2">
        <Image
          src="/assets/images/backgroundImage/pageNotFound.png"
          alt="404 Illustration"
          width={500}
          height={500}
          priority
          className="object-contain w-2/3 h-auto mx-auto md:h-full md:w-full"
        />
      </div>
    </div>
  );
}

export default PageNotFound;
