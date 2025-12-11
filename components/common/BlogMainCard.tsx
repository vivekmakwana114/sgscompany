import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blogData";

interface BlogMainCardProps {
  post: BlogPost;
}

export default function BlogMainCard({ post }: BlogMainCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="block group w-full">
      <div className="grid md:grid-cols-2 md:gap-6 gap-2 p-4 items-center bg-art-board rounded-2xl overflow-hidden hover:shadow-sm transition-all duration-300 border border-border">
        <div className="relative w-[255px] md:w-full h-[182px] md:h-[350px] rounded-md overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
        </div>

        <div className="flex flex-col justify-center md:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((cat, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-secondary/10 text-black text-xs font-medium rounded-md tracking-wide"
              >
                {cat}
              </span>
            ))}
          </div>

          <h2 className="text-xl md:text-3xl font-bold text-black mb-4 leading-tight group-hover:text-primary transition-colors">
            {post.title}
          </h2>

          <p className="text-secondary text-base md:text-lg md:mb-6 mb-2 line-clamp-3">
            {post.description}
          </p>

          <div className="flex items-center gap-2 text-sm text-secondary">
            <span className="text-secondary">{post.author}</span>
            <span className="text-secondary/30">|</span>
            <span className="text-secondary">{post.date}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
