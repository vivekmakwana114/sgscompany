"use client";
import Image from "next/image";
import React from "react";

interface Solution {
  title: string;
  description: string;
}

interface IndustryContent {
  aboutTitle: string;
  aboutDescription: string[];
  solutionsTitle: string;
  solutionsDescription?: string;
  solutions: Solution[];
}

interface AboutIndustryProps {
  content: IndustryContent;
}

export default function AboutIndustry({ content }: AboutIndustryProps) {
  return (
    <div className="w-full px-4 md:px-10 py-10 md:py-16 bg-white">
      <div className="">
        {/* About Section */}
        <div className="mb-10 md:mb-16">
          <h2 className="font-heading text-black text-2xl md:text-3xl font-bold mb-4 md:mb-6">
            {content.aboutTitle}
          </h2>
          <div className="space-y-4">
            {content.aboutDescription.map((paragraph, index) => (
              <p
                key={index}
                className="font-desc text-secondary text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Solutions Section */}
        <div>
          <h2 className="font-heading text-black text-2xl md:text-3xl font-bold mb-4 md:mb-6">
            {content.solutionsTitle}
          </h2>
          {content.solutionsDescription && (
            <p className="font-desc text-secondary text-base leading-relaxed mb-6">
              {content.solutionsDescription}
            </p>
          )}

          {/* Solutions List */}
          <div className="space-y-6 md:space-y-5">
            {content.solutions.map((solution, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-1">
                  <h3 className="font-heading text-black text-lg font-semibold mb-2">
                    {solution.title}
                  </h3>
                  <div className="flex items-start gap-2">
                    <Image
                      src="/assets/icon/bulllet_point.svg"
                      alt="bullets"
                      width={11}
                      height={11}
                      className="mt-2 shrink-0"
                    />
                    <p className="font-desc text-secondary text-base leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
