"use client";
import React, { useState } from "react";
import Image from "next/image";
import QuoteModal from "./QuoteModal";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  bgColor?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  bgColor = "bg-art-board",
}) => {
  return (
    <div className={`${bgColor} rounded-lg p-6  transition-shadow`}>
      <div className="mb-4">
        <div className="w-12 h-12 flex items-center justify-center">
          <Image src={icon} alt={title} width={40} height={40} />
        </div>
      </div>
      <h3 className="font-heading text-black text-lg font-bold mb-3">
        {title}
      </h3>
      <p className="font-desc text-secondary text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default function WhyChooseUs() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const features = [
    {
      icon: "/assets/icon/trusted-expertise.svg",
      title: "Trusted Expertise",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    },
    {
      icon: "/assets/icon/on-time-delivery.svg",
      title: "On-Time Delivery",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    },
    {
      icon: "/assets/icon/quality-assurance.svg",
      title: "Quality Assurance",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    },
    {
      icon: "/assets/icon/sustainable-approach.svg",
      title: "Sustainable Approach",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    },
  ];

  return (
    <>
      <div className="w-full px-4 md:px-10 py-16 border border-border bg-gray-50">
        <p className="text-sm text-primary font-medium tracking-wide">
          <span className="flex items-end mt-2">
            Why Choose Us
            <Image
              src="/assets/icon/horizontal_black.svg"
              alt="line"
              width={40}
              height={40}
              className="ml-1 pb-1"
            />
          </span>
        </p>
        <h2 className="font-heading text-black text-3xl md:text-4xl font-bold mb-3 mt-2">
          Your Trusted Chemical Partner
        </h2>
        <p className="font-desc text-secondary max-w-3xl mb-10">
          At SGS & Company, we go beyond supplying chemicals—we deliver
          reliability, quality, and value that power your growth.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-6">
            <FeatureCard {...features[0]} />
            <FeatureCard {...features[1]} />
          </div>

          <div className="flex flex-col gap-6">
            <FeatureCard {...features[2]} />
            <FeatureCard {...features[3]} />
          </div>

          <div className="bg-dark-sec rounded-lg p-6 border border-border hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="mb-4">
                <div className="w-12 h-12 flex items-center justify-center">
                  <Image
                    src="/assets/icon/global-network.svg"
                    alt="Global Network"
                    width={40}
                    height={40}
                  />
                </div>
              </div>
              <h3 className="font-heading text-black text-lg font-bold mb-3">
                Global Network
              </h3>
              <p className="font-desc text-secondary text-sm leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
                <br />
                <br />
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam. Lorem ipsum dolor sit amet, consectetur
                adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </p>
            </div>
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-primary text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-opacity-90 transition-opacity w-fit"
            >
              Get a Quote →
            </button>
          </div>
        </div>
      </div>

      {/* Quote Modal */}
      <QuoteModal
        open={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
}
