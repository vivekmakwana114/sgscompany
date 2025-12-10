 "use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  slug: string;
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
}

export default function BlogCard({
  slug,
  image,
  category,
  title,
  author,
  date,
}: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="flex w-[650px] h-[170px] bg-white px-4 md:px-10 border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      {/* Left Image */}
      <div className="relative w-28 sm:w-44 h-32 sm:h-32 shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="flex-1 p-4">

        {/* Category */}
        <span className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-medium rounded-md">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mt-2 line-clamp-2">
          {title}
        </h3>

        {/* Author + Date */}
        <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500 mt-3">
          <span>{author}</span>
          <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}
