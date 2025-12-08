import Banner2 from "@/components/common/Banner2";
import CallToAction from "@/components/others/CallToAction";
import React from "react";

const BlogMainPage = () => {
  return (
    <>
    <Banner2 title="Industry Updates" 
    subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    breadcrumbs={[
        {   label: "Home", href: "/" },
        { label: "Industry Updates", href: "/blog" },
      ]}/>
      <CallToAction/>
    </>
  );
};

export default BlogMainPage;
