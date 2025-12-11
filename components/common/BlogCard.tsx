import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blogData";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col sm:flex-row w-full bg-white p-4 border border-border rounded-xl overflow-hidden hover:shadow-md transition-all duration-300 group"
    >
      <div className="relative w-full sm:w-[280px] h-[150px] md:h-[164px] shrink-0 rounded-md overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="flex-1 bg-white mt-2 sm:ml-3 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-2">
          {post.categories.map((cat, index) => (
            <span
              key={index}
              className="inline-block px-3 py-1 w-fit bg-secondary/10 text-black text-xs font-medium rounded-md"
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="text-md sm:text-xl font-bold text-black line-clamp-2 md:mb-12 mb-2 group-hover:text-primary transition-colors">
          {post.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-secondary">
          <span className="text-secondary">{post.author}</span>
          <span className="text-secondary/30">|</span>
          <span className="text-secondary">{post.date}</span>
        </div>
      </div>
    </Link>
  );
}
