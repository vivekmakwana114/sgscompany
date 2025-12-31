"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

interface IndustryItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const industriesList: IndustryItem[] = [
  {
    id: 1,
    title: "Food & Beverages",
    description:
      "Certified food-grade chemicals from trusted suppliers Supplier of: Sodium Bicarbonate, Citric Acid Anhydrous, Glycerin",
    icon: "/assets/icon/food.svg",
  },
  {
    id: 2,
    title: "Pharmaceuticals",
    description:
      "High-purity chemicals for drug manufacturing and research Supplier of: Boric Acid, Citric Acid, Glycerin, Sodium Bicarbonate",
    icon: "/assets/icon/pharma.svg",
  },
  {
    id: 3,
    title: "Textiles & Dyeing",
    description:
      "Specialty chemicals for fabric processing and coloring Supplier of: Acrylic Acid, Hydrogen Peroxide, processing chemicals",
    icon: "/assets/icon/pharma.svg",
  },
  {
    id: 4,
    title: "Water Treatment",
    description:
      "Complete chemical solutions for safe, clean water processing Supplier of: Bleaching Powder, Calcium Chloride, Hydrogen Peroxide",
    icon: "/assets/icon/pharma.svg",
  },
  {
    id: 5,
    title: "Cosmetics & Personal Care",
    description:
      "Safe, certified ingredients for beauty and hygiene products Supplier of: Glycerin, Boric Acid, specialty cosmetic compounds",
    icon: "/assets/icon/cosmetics.svg",
  },
  {
    id: 6,
    title: "Detergents & Cleaning",
    description:
      "Quality ingredients for effective cleaning formulations Supplier of: SLS, Sodium Bicarbonate, Citric Acid",
    icon: "/assets/icon/detergents.svg",
  },
  {
    id: 7,
    title: "Rubber & Plastics Manufacturing",
    description:
      "Essential compounds for polymer production and processing Supplier of: Zinc Oxide, Acrylic Acid, processing aids",
    icon: "/assets/icon/detergents.svg",
  },
];

export default function IndustryWeServe() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="relative w-full overflow-hidden">
      <div className="px-5 lg:px-12 py-8 lg:py-12 max-w-[1500px] mx-auto">
        <div className="flex items-start lg:items-center justify-between w-full">
          <div>
            <h5 className="font-heading text-primary text-sm tracking-wider font-medium mb-2">
              <p className="text-sm text-primary font-medium tracking-wide">
                <span className="flex items-end mt-2">
                  Industries We Serve
                  <Image
                    src="/assets/icon/horizontal_black.svg"
                    alt="line"
                    width={40}
                    height={40}
                    className="ml-1 pb-1"
                  />
                </span>
              </p>
            </h5>
            <h2 className="font-heading text-black text-3xl max-w-lg font-semibold leading-relaxed mb-2">
              Serving Industries Across India and the Globe
            </h2>
            <p className="font-desc text-secondary max-w-4xl mb-6">
             As leading chemical exporters and suppliers in India, we provide specialized solutions for every sector.
            </p>
          </div>

          <Link href={routes?.industries} className="hidden lg:block">
            <button className="px-6 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition mt-5">
              View all Industries →
            </button>
          </Link>
        </div>

        <Link href={routes?.industries} className="lg:hidden">
          <button className="px-6 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition">
            View all Industries →
          </button>
        </Link>
      </div>

      <div className="relative w-full">
        <Image
          src="/assets/images/industry.png"
          alt="Industry Background"
          width={2000}
          height={2000}
          className="w-full h-[450px] lg:h-[850px] object-cover"
        />

        <div
          className="
                        absolute 
                        top-1/2 
                        left-1/2 md:left-auto
                        right-auto md:right-8
                        transform -translate-y-1/2 -translate-x-1/2 md:translate-x-0
                        w-[90%] 
                        md:w-[450px] 
                        lg:w-[520px]
                    "
        >
          <div className="bg-white shadow-lg border border-border rounded-xl p-4 lg:p-8">
            {industriesList?.map((industry, index) => (
              <div key={industry?.id} className="border-b last:border-none">
                <button
                  onClick={() => toggle(index)}
                  className="flex items-center justify-between w-full py-4"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={industry?.icon}
                      alt={industry?.title}
                      width={24}
                      height={24}
                    />
                    <span className="font-heading text-lg font-semibold text-black truncate">
                      {industry?.title}
                    </span>
                  </div>

                  <span className="text-xl font-bold text-secondary">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                {openIndex === index && industry?.description && (
                  <div className="px-10 pb-4 text-gray-600 text-sm leading-relaxed">
                    {industry?.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
