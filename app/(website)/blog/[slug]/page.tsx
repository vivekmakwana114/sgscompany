 import { blogPosts } from "@/data/blogData";
import Image from "next/image";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export default function BlogDetailPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold">Blog not found</h2>
        <Link href="/blog" className="text-orange-500 underline mt-3 block">
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-3">
        <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> /{" "}
        <span className="text-gray-800">{post.title}</span>
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold mb-6">{post.title}</h1>

      {/* Featured Image */}
      <div className="relative w-full h-96 mb-10">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover rounded-xl"
        />
      </div>

      {/* Content */}
      <article
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Author + Date */}
      <div className="mt-10 text-gray-500 flex gap-6">
        <span>Author: {post.author}</span>
        <span>{post.date}</span>
      </div>

      {/* Share Section */}
      <div className="mt-6 flex gap-4 text-orange-500">
        <button>FB</button>
        <button>IG</button>
        <button>LI</button>
      </div>
    </div>
  );
}
