import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductData } from "@/data/productsData";
import QuoteModal from "./QuoteModal";

interface ProductBannerProps {
  product: ProductData["banner"];
}

const ProductBanner: React.FC<ProductBannerProps> = ({ product }) => {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  return (
    <div className="w-full bg-dark-sec py-10 md:py-16">
      <div className="px-5 pt-8 pb-5 md:px-10 md:pt-8 md:pb-8">
        <div className="text-xs md:text-sm text-secondary mb-8">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/products" className="hover:text-primary">
            Polymers
          </Link>{" "}
          / <span className="font-semibold text-black">{product.title}</span>
        </div>

        <div className="flex flex-col-reverse md:flex-row gap-8 lg:gap-16 items-start">
          <div className="w-full md:w-1/2 lg:w-[55%]">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8">
              {product.title}
            </h1>

            <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div>
                  <div className="text-xs text-secondary mb-1">CAS Number</div>
                  <div className="font-bold text-black">
                    {product.casNumber}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-1">
                    Molecular Formula
                  </div>
                  <div className="font-bold text-black">
                    {product.molecularFormula}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-1">
                    Molecular Weight
                  </div>
                  <div className="font-bold text-black">
                    {product.molecularWeight}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-1">Pack Size</div>
                  <div className="font-bold text-black">{product.packSize}</div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-1">HSN Code</div>
                  <div className="font-bold text-black">{product.hsnCode}</div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-1">MSDS</div>
                  <Link
                    onClick={() => window.print()}
                    href="#"
                    className="flex items-center gap-1 text-primary font-medium hover:underline"
                  >
                    <Image
                      src="/assets/icon/pdf.svg"
                      width={16}
                      height={16}
                      alt="Download PDF"
                    />
                    Download
                  </Link>
                </div>
              </div>
            </div>

            <p className="text-secondary leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex flex-row gap-2 whitespace-nowrap">
              <button
                onClick={() => setQuoteModalOpen(true)}
                className="bg-primary text-white px-3 py-1.5 text-xs rounded font-semibold hover:bg-primary/80 transition-colors flex items-center justify-center sm:px-8 sm:py-3 sm:text-base"
              >
                <span className="flex items-center gap-1 sm:gap-2">
                  Get a Quote
                  <span className="md:flex">
                    <Image
                      src="/assets/icon/arrowRight.svg"
                      width={16}
                      height={16}
                      alt="Get a Quote"
                    />
                  </span>
                </span>
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("specs");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="border border-primary text-primary px-3 py-1.5 text-xs rounded font-semibold hover:bg-primary/80 transition-colors sm:px-8 sm:py-3 sm:text-base"
              >
                Explore Specification
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-[45%] flex justify-center md:justify-end">
            <div className="bg-white p-4 rounded-lg shadow-sm w-full max-w-[500px] aspect-square flex items-center justify-center relative">
              <div className="relative w-full h-full">
                <Image
                  src={product.chemicalImage}
                  alt={`${product.title} Structure`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <QuoteModal
        open={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
};

export default ProductBanner;
