"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ProductData } from "@/data/productsData";

interface ProductSpecificationsProps {
  product: ProductData;
}

const sections = [
  { id: "specs", label: "Product Specifications" },
  { id: "packaging", label: "Available Packaging" },
  { id: "applications", label: "Applications" },
  { id: "safety", label: "Safety & Handling" },
];

const HazardSymbols: React.FC<{ symbols: string[] }> = ({ symbols }) => (
  <div>
    <h3 className="text-lg font-bold text-black mb-4">Hazard Symbols</h3>
    <div className="flex flex-wrap gap-2">
      {symbols.map((symbol, index) => (
        <div key={index} className="w-12 h-12 relative p-1">
          <Image
            src={symbol}
            alt="Hazard Symbol"
            width={64}
            height={64}
            className="object-contain w-full h-full"
          />
        </div>
      ))}
    </div>
  </div>
);

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  product,
}) => {
  const [activeSection, setActiveSection] = useState("specs");
  const [openSpecIndex, setOpenSpecIndex] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const toggleSpec = (index: number) => {
    setOpenSpecIndex(openSpecIndex === index ? null : index);
  };

  const renderContent = (sectionId: string) => {
    switch (sectionId) {
      case "specs":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-black">
              Product Specifications
            </h2>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F2F2F2]">
                    <th className="p-4 font-bold text-black border-b border-gray-200 w-1/3">
                      TEST
                    </th>
                    <th className="p-4 font-bold text-black border-b border-gray-200">
                      SPECIFICATION
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.specifications.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="p-4 text-black font-medium">
                        {item.test}
                      </td>
                      <td className="p-4 text-secondary">
                        {item.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Accordion View */}
            <div className="md:hidden border border-gray-200">
              <div className="font-bold text-black p-4 bg-[#F2F2F2] border-b border-gray-200">
                TEST
              </div>
              <div>
                {product.specifications.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-200 last:border-0"
                  >
                    <button
                      onClick={() => toggleSpec(index)}
                      className="w-full flex justify-between items-center p-4 text-left font-medium text-black bg-white"
                    >
                      <span>{item.test}</span>
                      <span className="text-black text-xl">
                        {openSpecIndex === index ? "−" : "+"}
                      </span>
                    </button>
                    {openSpecIndex === index && (
                      <div>
                        <div className="p-4 font-bold text-black bg-[#F2F2F2] border-t border-gray-200">
                          SPECIFICATION
                        </div>
                        <div className="p-4 text-secondary bg-white border-t border-gray-200">
                          {item.specification}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "packaging":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-black">
              Available Packaging
            </h2>
            <ul className="space-y-3">
              {product.availablePackaging.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#FF6B35] mr-2 mt-1.5">♦</span>
                  <span className="text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      case "applications":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-black">Applications</h2>
            <div className="space-y-8">
              {product.applications.map((app, index) => (
                <div key={index}>
                  <h3 className="text-lg font-bold text-black mb-3">
                    {app.industry}
                  </h3>
                  <ul className="space-y-3">
                    {app.items.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-[#FF6B35] mr-2 mt-1.5">♦</span>
                        <div>
                          <span className="font-bold text-black">
                            {item.title}
                          </span>{" "}
                          :{" "}
                          <span className="text-secondary">
                            {item.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case "safety":
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-black">
              Safety & Handling
            </h2>
            <ul className="space-y-3">
              {product.safetyHandling.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#FF6B35] mr-2 mt-1.5">♦</span>
                  <span className="text-secondary font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white py-10 md:py-16">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 ">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-start">
          {/* Mobile Horizontal Navigation */}
          <div className="md:hidden w-full overflow-x-auto pb-4 mb-6 sticky top-[70px] bg-white z-10 hide-scrollbar">
            <div className="flex space-x-6  min-w-max px-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`pb-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    activeSection === section.id
                      ? "border-b-2 border-[#FF6B35] text-[#FF6B35]"
                      : "text-secondary hover:text-black"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar Navigation (Desktop) */}
          <div className="hidden md:block w-1/4 min-w-[250px] sticky top-24">
            <div className="border-r-2 border-gray-100 mb-8 pr-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`block w-full text-left  py-3 text-sm font-medium transition-colors border-r-2 -mr-[2px] ${
                    activeSection === section.id
                      ? "border-[#FF6B35] text-[#FF6B35]"
                      : "border-transparent text-secondary hover:text-black"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
            {/* Hazard Symbols in Sidebar */}
            <HazardSymbols symbols={product.hazardSymbols} />
          </div>

          {/* Content Area (Stacked for both mobile and desktop) */}
          <div className="w-full md:w-3/4 space-y-16">
            {sections.map((section) => (
              <div key={section.id} id={section.id} className="scroll-mt-32">
                {renderContent(section.id)}
              </div>
            ))}

            {/* Hazard Symbols for Mobile (Hidden on Desktop) */}
            <div className="md:hidden">
              <HazardSymbols symbols={product.hazardSymbols} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSpecifications;
