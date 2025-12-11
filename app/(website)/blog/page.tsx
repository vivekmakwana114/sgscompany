"use client";
import React, { useState } from "react";
import BlogCard from "@/components/common/BlogCard";
import BlogMainCard from "@/components/common/BlogMainCard";
import { blogData, allCategories } from "@/data/blogData";
import Banner2 from "@/components/common/Banner2";
import Image from "next/image";
import CallToAction from "@/components/others/CallToAction";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(20);

  const filteredPosts =
    selectedCategory === "All"
      ? blogData
      : blogData.filter((post) => post.categories.includes(selectedCategory));

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 9);
  };

  return (
    <div>
      <Banner2
        title="Industry Updates"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industry Updates", href: "/blog" },
        ]}
      />
      <div className="min-h-screen bg-art-board pb-8">
        <div className="px-4 md:px-10 py-10">
          <div className="mb-5 md:mb-12">
            <h2 className="font-heading text-black text-2xl md:text-3xl font-bold mb-6">
              Browse by Categories
            </h2>
            <div className="mb-0 overflow-x-auto pb-2 hide-scrollbar">
              <div className="flex gap-3 min-w-max md:min-w-0">
                {allCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setVisibleCount(20);
                    }}
                    className={`
                      px-6 py-3 rounded-md font-medium text-sm transition-all duration-200
                      whitespace-nowrap
                      ${
                        selectedCategory === category
                          ? "bg-white text-primary shadow-lg"
                          : "bg-art-board text-secondary border border-border hover:border-primary hover:text-primary"
                      }
                    `}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Latest Updates Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Latest Updates</h1>
            <p className="text-gray-500 mt-2">
              Discover the latest trends, industry insights, and news from our
              business.
            </p>
          </div>

          {/* Content */}
          {filteredPosts.length > 0 ? (
            <div className="space-y-10">
              {/* Featured Post */}
              <div className="mb-5">
                <BlogMainCard post={featuredPost} />
              </div>

              {/* Post List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {remainingPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>

              {visibleCount < filteredPosts.length && (
                <div className="flex justify-center mt-12">
                  <button 
                    onClick={handleLoadMore}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-md font-medium transition bg-white text-primary border border-primary hover:bg-primary/20 whitespace-nowrap text-sm sm:text-base"
                  >
                    <span className="flex items-center gap-2">
                      Load More Insights
                      <span className="flex">
                        <Image
                          src="/assets/icon/rightArrow.svg"
                          width={20}
                          height={20}
                          alt="arrow"
                        />
                      </span>
                    </span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-20 text-center text-gray-500">
              No posts found for this category.
            </div>
          )}
        </div>
      </div>

      <div className="md:mb-10 mb-8">
        <CallToAction />
      </div>
    </div>
  );
}
