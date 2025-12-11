"use client";
import { Section } from "@/data/blogDetailContentData";
import BlogContent from "./BlogContent";

interface BlogDetailContentProps {
  sections?: Section[];
}

export default function BlogDetailContent({
  sections,
}: BlogDetailContentProps) {
  return (
    <div className="flex-1 pr-0 lg:pr-8">
      {sections?.map((section, index) => (
        <BlogContent
          key={index}
          heading={section.heading}
          paragraphs={section.paragraphs}
          bullets={section.bullets}
          image={section.image}
        />
      ))}
    </div>
  );
}
