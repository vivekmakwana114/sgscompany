import Banner2 from "@/components/common/Banner2";
import FAQ from "@/components/common/FAQ";
import React from "react";

const FAQPage = () => {
  return (
    <div>
      <Banner2
        title="Frequently Asked Questions"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ's", href: "/faq" },
        ]}
      />
      <div className="mt-8">
       <h2 className="px-4 md:px-10 text-sm md:text-xl text-black font-semibold tracking-wide mb-6 md:mb-10">All FAQ&apos;s</h2>
        <FAQ/>
      </div>
      <div className="mt-8">
       <h2 className="px-4 md:px-10 text-sm md:text-xl text-black font-semibold tracking-wide mb-6 md:mb-10">Fluid Dynamics FAQ&apos;s</h2>
        <FAQ/>
      </div>
      <div className="mt-8">
       <h2 className="px-4 md:px-10 text-sm md:text-xl text-black font-semibold tracking-wide mb-6 md:mb-10">Crop Science FAQ&apos;s</h2>
        <FAQ/>
      </div>
    </div>
  );
};

export default FAQPage;
