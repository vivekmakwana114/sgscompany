"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import { blogData } from "@/data/blogData";
import BlogCard from "./BlogCard";

interface BlogPost {
  id: number;
  image: string;
  category: string;
  title: string;
  author: string;
  date: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    image: "/assets/icon/blog_image.svg",
    category: "Insights",
    title: "Sustainable Chemical Solutions for Modern Industries",
    author: "SGS Editorial Team",
    date: "06 Aug, 2025",
  },
  {
    id: 2,
    image: "/assets/icon/blog_image.svg",
    category: "Insights",
    title: "Sustainable Chemical Solutions for Modern Industries",
    author: "SGS Editorial Team",
    date: "06 Aug, 2025",
  },
  {
    id: 3,
    image: "/assets/icon/blog_image.svg",
    category: "Insights",
    title: "Sustainable Chemical Solutions for Modern Industries",
    author: "SGS Editorial Team",
    date: "06 Aug, 2025",
  },
  {
    id: 4,
    image: "/assets/icon/blog_image.svg",
    category: "Insights",
    title: "Sustainable Chemical Solutions for Modern Industries",
    author: "SGS Editorial Team",
    date: "06 Aug, 2025",
  },
];

export default function InsightsUpdates() {
  return (
    <section className="bg-art-board md:py-8 lg:py-8">
      <div className="px-4 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 md:mb-12 gap-4">
          <div className="mb-0">
            <p className="text-sm text-primary font-medium tracking-wide">
              <span className="flex items-end mt-2">
                Insights & Updates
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
              Stay Informed with SGS & Company
            </h2>
            <p className="text-sm md:text-base text-secondary mt-2 max-w-3xl">
              Discover the latest news, chemical insights, and industry news
              that matter to your business.
            </p>
          </div>

          <div className="pt-0">
            <Link
              href={routes?.blog}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300 whitespace-nowrap self-start lg:self-auto"
            >
              <span>View all Insights</span>
              <span className="flex">
                <Image
                  src="/assets/icon/arrowRight.svg"
                  width={20}
                  height={20}
                  alt="arrow"
                  className="brightness-0 invert"
                />
              </span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {blogData.slice(0, 4).map((post) => (
            <div key={post.id} className="h-full">
              <BlogCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
