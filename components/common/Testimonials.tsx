"use client";
import React, { useState } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  title: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Chetan Bhagat",
    role: "Procurement Manager",
    company: "Manufacturing Industry",
    image: "/assets/icon/profileImage.svg",
    quote:
      "SGS & Company has been our trusted supplier for years. Their product quality and timely support help us keep our operations running smoothly.",
    title: "Reliable Long-Term Partner",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Operations Head",
    company: "Textile Industry",
    image: "/assets/icon/profileImage2.svg",
    quote:
      "The consistency and quality of chemicals from SGS & Company have been exceptional. They understand our needs and deliver on time, every time.",
    title: "Exceptional Quality & Service",
  },
  {
    id: 3,
    name: "Rajesh Kumar",
    role: "Supply Chain Director",
    company: "Pharmaceutical Industry",
    image: "/assets/icon/profileImage3.svg",
    quote:
      "Working with SGS & Company has been a game-changer for our business. Their expertise and reliability make them an invaluable partner.",
    title: "Trusted Industry Partner",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = testimonialsData[currentIndex];

  const getReorderedTestimonials = () => {
    const totalItems = testimonialsData.length;
    const reorderedTestimonials = [];

    for (let i = 0; i < totalItems; i++) {
      const offset = i - 1;
      const actualIndex = (currentIndex + offset + totalItems) % totalItems;
      reorderedTestimonials.push({
        ...testimonialsData[actualIndex],
        isActive: i === 1,
      });
    }

    return reorderedTestimonials;
  };

  return (
    <section className="bg-dark-sec ">
      <div className="px-4 md:px-10 py-10">
        <div className="mb-8 md:mb-12">
          <p className="text-sm text-primary font-medium tracking-wide">
            <span className="flex items-end mt-2">
              What Our Clients Say
              <Image
                src="/assets/icon/horizontal_black.svg"
                alt="line"
                width={40}
                height={40}
                className="ml-1 pb-1"
              />
            </span>
          </p>
          <h2 className="text-2xl pt-3 md:text-3xl lg:text-4xl font-bold text-black">
           Trusted by India&apos;s Industrial Leaders
          </h2>
          <p className="text-sm pt-3 md:text-base text-secondary mt-2 max-w-2xl">
            Our clients rely on us for consistent quality, timely service, and
            reliable partnerships. Here&apos;s what they have to say about SGS &
            Company.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
            <div className="hidden md:block order-1">
              <div className="flex flex-col gap-[100px] items-start pl-[80px]">
                {getReorderedTestimonials().map((testimonial) => (
                  <button
                    key={testimonial.id}
                    onClick={() => {
                      const originalIndex = testimonialsData.findIndex(
                        (t) => t.id === testimonial.id
                      );
                      setCurrentIndex(originalIndex);
                    }}
                    className={`relative rounded-full overflow-hidden transition-all duration-1200 ease-in-out ${
                      testimonial.isActive
                        ? "w-20 h-20 translate-x-12"
                        : "w-15 h-15 opacity-60 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="order-2 p-5 md:p-0 relative min-h-[500px] flex flex-col justify-center">
              <div 
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "url('/assets/icon/quoteFormBack.svg')",
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  filter: "grayscale(100%)",
                  opacity: 0.1, 
                }}
              />

              {/* Content Layer */}
              <div className="relative z-10">
                <div className="">
                  <Image
                    src="/assets/icon/quotemarks-left.svg"
                    alt="testimonials"
                    width={80}
                    height={80}
                    className="object-cover"
                    style={{ filter: "grayscale(100%)" }}
                  />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-black pt-8 md:pt-12 mb-4 italic">
                  {currentTestimonial.title}
                </h3>

                <p className="font-testimonial italic text-base md:text-lg text-secondary leading-relaxed mb-6">
                  &quot;{currentTestimonial.quote}&quot;
                </p>
              </div>
            </div>
          </div>

          <div className="md:hidden px-5">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p className="text-base font-semibold text-black">
                  {currentTestimonial.name}
                </p>
                <p className="text-sm text-secondary">
                  {currentTestimonial.role}, {currentTestimonial.company}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-6 md:mt-8 px-5 md:px-0">
            <button
              onClick={handlePrevious}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-md border border-border bg-white hover:bg-gray-50 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <Image
                src="/assets/icon/leftArrow.svg"
                width={20}
                height={20}
                alt="Move BackWard"
                className="brightness-0"
                style={{ filter: "brightness(0)" }}
              />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-md border border-border bg-white hover:bg-gray-50 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <Image
                src="/assets/icon/rightArrow.svg"
                width={20}
                height={20}
                alt="Move Forward"
                className="brightness-0"
                style={{ filter: "brightness(0)" }}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
