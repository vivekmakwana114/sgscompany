"use client";
import { useParams } from "next/navigation";
import Banner2 from "@/components/common/Banner2";
import AboutIndustry from "@/components/others/AboutIndustry";
import { getIndustryBySlug } from "@/data/industriesData";
import { notFound } from "next/navigation";
import OurProduct from "@/components/common/OurProduct";
import StatisticContainer from "@/components/common/StatisticContainer";
import CallToAction2 from "@/components/others/CallToAction2";
import WhyChooseUs from "@/components/common/WhyChooseUs";
import ContactForm from "@/components/common/ContactForm";
import FAQ from "@/components/common/FAQ";
import PageNotFound from "@/components/static/PageNotFound";

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return <PageNotFound />;
  }

  const breadcrumbName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries We Serve", href: "/industries" },
    { label: breadcrumbName, href: `/industries/${slug}` },
  ];

  return (
    <div>
      <Banner2
        image={industry.banner.image}
        title={industry.banner.title}
        subtitle={industry.banner.subtitle}
        breadcrumbs={breadcrumbs}
      />
      <AboutIndustry content={industry.content} />
      <OurProduct
        title={`Key Products for the ${industry.banner.title}`}
        subtitle="Trusted chemicals that meet the highest purity and safety standards."
      />
      <StatisticContainer />
      <CallToAction2 />
      <WhyChooseUs />
      <ContactForm />
      <FAQ />
    </div>
  );
}
