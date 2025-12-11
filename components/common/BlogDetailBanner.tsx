"use client";
import Image from "next/image";

interface Breadcrumb {
  label: string;
  href: string;
}

interface BlogDetailBannerProps {
  categories: string[];
  title: string;
  date: string;
  author: string;
  image: string;
  breadcrumbs: Breadcrumb[];
}

export default function BlogDetailBanner({
  categories,
  title,
  date,
  author,
  image,
  breadcrumbs,
}: BlogDetailBannerProps) {
  return (
    <div className="mb-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs md:text-sm whitespace-nowrap overflow-x-auto hide-scrollbar mb-6">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <div key={index} className="flex items-center gap-2">
              <a
                href={crumb.href}
                className={`hover:text-primary transition-colors ${
                  isLast ? "text-black font-medium" : "text-gray-500"
                }`}
              >
                {crumb.label}
              </a>
              {!isLast && <span className="text-gray-400">/</span>}
            </div>
          );
        })}
      </div>

      <div className="flex-1 bg-white mt-2 flex flex-col">
        <h3 className="text-xl md:text-4xl font-bold text-black md:line-clamp-2 md:mb-5 mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>

      <div className="flex-1 bg-white mt-2 flex flex-wrap items-center gap-3 sm:gap-4 mb-2 md:mb-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category, index) => (
            <span
              key={index}
              className="inline-block px-3 py-1 bg-secondary/10 text-black text-xs font-medium rounded-md"
            >
              {category}
            </span>
          ))}
        </div>

        <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-secondary/20"></span>

        <div className="flex items-center gap-2 text-xs sm:text-base whitespace-nowrap">
          <span className="text-secondary">{author}</span>
          <span className="text-secondary/20">|</span>
          <span className="text-secondary">{date}</span>
        </div>
      </div>

      {/* Featured Image */}
      <div className="relative w-full h-[300px] md:h-[500px] rounded-2xl overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover" priority />
      </div>
    </div>
  );
}
