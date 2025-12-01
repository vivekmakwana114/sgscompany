"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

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
    <section className="bg-art-board py-10 md:py-8 lg:py-8">
      <div className="px-4 md:px-10 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
          <div className="mb-6 md:mb-0">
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

          <div className="pt-3 md:pt-0">
            <Link
              href={routes?.blog}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300 whitespace-nowrap self-start md:self-auto"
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
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-art-board rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-border">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative w-full sm:w-80 h-48 sm:h-auto shrink-0">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 p-2 sm:p-2 flex flex-col justify-between">
                  <div>
                    <span className="inline-block p-2 py-1 bg-secondary/20 text-black text-xs font-medium rounded-md mb-3">
                      {post.category}
                    </span>

                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                      {post.title}
                    </h3>
                  </div>

                  {/* Author and Date */}
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
