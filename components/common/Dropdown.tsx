"use client";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import {
  industriesData,
  productCategories,
  productListColumn1,
  productListColumn2,
  productAd,
} from "@/data/dropdownData";

export const Dropdown = ({ label }: { label: string }) => {
  if (label === "Industries We Serve") {
    return (
      <div className="absolute left-0 mt-3 w-[600px] bg-white rounded-lg shadow-lg p-5 z-50">
        <h4 className="text-secondary font-semibold mb-3">Industries</h4>

        <div className="grid grid-cols-3 gap-4">
          {industriesData.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md cursor-pointer">
              <Image src={item.icon} width={28} height={28} alt={item.label} />
              <p className="text-sm text-secondary">{item.label}</p>
            </div>
          ))}
        </div>

        <Link
          href={routes?.home}
          className="mt-4 block text-center text-primary font-semibold hover:underline"
        >
          View All Industries →
        </Link>
      </div>
    );
  }

  if (label === "Our Products") {
    return (
      <div className="absolute left-0 mt-3 w-[950px] bg-white rounded-lg shadow-lg p-5 z-50 grid grid-cols-4 gap-6">

        {/* Column 1 - Categories */}
        <div>
          <h4 className="text-secondary font-semibold mb-3">Categories</h4>
          <div className="flex flex-col gap-2">
            {productCategories.map((cat, i) => (
              <p key={i} className="text-sm text-secondary hover:text-primary cursor-pointer">
                {cat}
              </p>
            ))}
          </div>
        </div>

        {/* Column 2 - Product List A */}
        <div>
          <h4 className="text-secondary font-semibold mb-3">Products</h4>
          <div className="flex flex-col gap-3">
            {productListColumn1.map((product, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer">
                <Image src={product.icon} width={30} height={30} alt={product.label} />
                <p className="text-sm text-secondary">{product.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3 - Product List B */}
        <div className="flex flex-col gap-3 pt-8">
          {productListColumn2.map((product, i) => (
            <div key={i} className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer">
              <Image src={product.icon} width={30} height={30} alt={product.label} />
              <p className="text-sm text-secondary">{product.label}</p>
            </div>
          ))}
        </div>

        {/* Column 4 - Advertisement */}
        <div className="flex flex-col gap-3">
          <Image
            src={productAd.image}
            width={240}
            height={140}
            alt="Advertisement"
            className="rounded-md object-cover"
          />

          <h4 className="font-semibold text-secondary">{productAd.title}</h4>
          <p className="text-sm text-secondary">{productAd.description}</p>

          <Link
            href={productAd.link}
            className="text-primary font-semibold hover:underline"
          >
            Read More →
          </Link>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg p-3 z-50">
      <p className="text-secondary text-sm">Dropdown Content Coming Soon...</p>
    </div>
  );
};
