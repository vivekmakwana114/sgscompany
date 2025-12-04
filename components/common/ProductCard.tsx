"use client";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  slug: string;
  name: string;
  image: string;
  description: string[];
  origin: string;
}

export default function ProductCard({
  slug,
  name,
  image,
  description,
  origin,
}: ProductCardProps) {
  return (
    <Link href={`/products/${slug}`} className="h-full block">
      <div className="relative border border-primary rounded-xl p-4 cursor-pointer hover:shadow-md transition-all min-h-[200px] h-full flex items-start gap-4 bg-white">
        {/* Image Section - 35% width */}
        <div className="w-[35%] flex justify-center pt-2">
          <Image
            src={image}
            alt={name}
            width={120}
            height={120}
            className="object-contain"
          />
        </div>

        {/* Content Section - 65% width */}
        <div className="w-[65%] flex flex-col justify-between h-full py-2 pr-2 pl-2">
          <div>
            <h3 className="font-heading text-black text-lg md:text-xl font-bold mb-2 leading-tight break-words">
              {name.toUpperCase()}
            </h3>

            <div className="space-y-1 mb-4">
              {description.map((item, index) => (
                <p
                  key={index}
                  className="text-[14px] text-secondary leading-tight line-clamp-2"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between w-full mt-auto">
            <p className="text-[14px] text-secondary font-medium">{origin}</p>
            <Image
              src="/assets/icon/rightArrow.svg"
              alt="arrow"
              width={16}
              height={16}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
