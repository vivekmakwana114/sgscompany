"use client";
import Banner2 from "@/components/common/Banner2";
import BlogCard from "@/components/common/BlogCard";
import BlogMainCard from "@/components/common/BlogMainCard";
import CallToAction from "@/components/others/CallToAction";

const BlogMainPage = () => {
  return (
    <>
      <Banner2
        title="Industry Updates"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industry Updates", href: "/blog" },
        ]}
      />
      <BlogMainCard
        image="/assets/images/blog_pharma.png"
        categories={["Insights", "Oil & Gas"]}
        title="Sustainable Chemical Solutions for Modern Industries"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in..more"
        author="SGS Editorial Team"
        date="05 Aug, 2025"
        link="/insights/sustainable-chemical-solutions"
      />
      <BlogCard
        slug="sustainable-chemical-solutions"
        image="/assets/images/blog_pharma.png"
        category="Insights"
        title="Sustainable Chemical Solutions for Modern Industries"
        author="SGS Editorial Team"
        date="05 Aug, 2025"
        excerpt="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in..more"
      />
      <CallToAction />
    </>
  );
};

export default BlogMainPage;
