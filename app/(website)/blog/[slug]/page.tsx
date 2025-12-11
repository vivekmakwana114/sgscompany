import { notFound } from "next/navigation";
import { blogData } from "@/data/blogData";

export async function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

import BlogDetailBanner from "@/components/common/BlogDetailBanner";
import BlogDetailContent from "@/components/common/BlogDetailContent";
import BlogSidebar from "@/components/common/BlogSidebar";
import InsightsUpdates from "@/components/common/InsightsUpdates";
import { blogContentData } from "@/data/blogDetailContentData";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);
  const contentData = blogContentData[slug] || blogContentData["default"];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white pb-16">
      <div className="px-4 sm:px-6 lg:px-8 pt-[80px] pb-5">
        <BlogDetailBanner
          categories={post.categories}
          title={post.title}
          date={post.date}
          author={post.author}
          // image={post.image}
          image="/assets/images/blog_pharma.png"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title, href: `/blog/${post.slug}` },
          ]}
        />

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Pass structured sections */}
          <BlogDetailContent sections={contentData?.sections} />
          <BlogSidebar />
        </div>
      </div>

      <InsightsUpdates />
    </div>
  );
}
