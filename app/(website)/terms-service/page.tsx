import Banner2 from "@/components/common/Banner2";
import LegalSection from "@/components/common/LegalSection";
import { legalPages } from "@/data/legalContent";
import React from "react";

const TermsAndConditionPage = () => {
  const pageData = legalPages["terms-service"];

  return (
    <>
      <Banner2
        title={pageData.title}
        subtitle={pageData.subtitle}
        breadcrumbs={pageData.breadcrumbs}
      />
      <div className="px-4 md:px-10 py-10">
        {pageData.sections.map((section, index) => (
          <LegalSection
            key={index}
            heading={section.heading}
            paragraphs={section.paragraphs}
            bullets={section.bullets}
          />
        ))}
      </div>
    </>
  );
};

export default TermsAndConditionPage;
