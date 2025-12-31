"use client";
import Banner from "@/components/common/Banner";
import routes from "../routes";
import StatisticContainer from "@/components/common/StatisticContainer";
import AboutInfo from "@/components/common/AboutInfo";
import IndustryWeServe from "@/components/others/IndustryWeServe";
import OurProduct from "@/components/common/OurProduct";
import Partnership from "@/components/common/Partnership";
import WhyChooseUs from "@/components/common/WhyChooseUs";
import Testimonials from "@/components/common/Testimonials";
import ContactForm from "@/components/common/ContactForm";
import InsightsUpdates from "@/components/common/InsightsUpdates";
import CallToAction from "@/components/others/CallToAction";

export default function Home() {
  const homePageBanner = [
    {
      image: "/assets/banner/homePageBanner.png",
      title: "Leading Chemical Supplier in India",
      subtitle:
        "Trusted chemical suppliers and manufacturers in India since 2016. We deliver quality industrial chemicals nationwide across India.",
      buttonPrimary: "Request a Quote",
      buttonSecondary: "Browse Our Products",
      buttonSecondaryTarget: routes?.products,
      titleColor: "text-white",
      buttonPrimaryAction: "openQuote",
      buttonSecondaryAction: "link",
    },
    {
      image: "/assets/banner/homePageBanner_2.png",
      title: "Reliable Chemical Exporters in India",
      subtitle: "Exporting to Singapore, UAE, Kenya, Africa and more",
      buttonSecondary: "Browse Our Products",
      titleColor: "text-white",
      buttonPrimaryAction: "openQuote",
      buttonSecondaryAction: "link",
      buttonSecondaryTarget: routes?.products,
    },
  ] as const;

  const aboutInfoData = {
    factoryImage: "/assets/images/factory.png",
    warehouseImage: "/assets/images/warehouse.png",
    sectionLabel: "Who We Are",
    heading: (
      <>
       Your Trusted Chemical Supplier in India
      </>
    ),
    description:
      "SGS & Company is among the leading chemical suppliers in India, specializing in industrial and specialty chemicals for businesses nationwide. As authorized distributors for major chemical manufacturers in India, including Reliance Industries, GNFC, and GACL, we ensure you receive genuine, certified products. Whether you're looking for a Zinc Oxide supplier, Bleaching Powder supplier, or Sodium Bicarbonate supplier, we maintain extensive inventory to meet your demands.",
    buttonText: "Learn more About Us →",
    buttonLink: routes?.about,
  };

  return (
    <>
      <div className="relative">
        <Banner slides={[...homePageBanner]} />
        <AboutInfo data={aboutInfoData} />
        <StatisticContainer />
        <IndustryWeServe />
        <OurProduct
          title="Popular Chemical Products from Top Suppliers in India"
          subtitle="High-demand industrial chemicals with certifications and quality assurance"
        />
        <Partnership />
        <WhyChooseUs />
        <Testimonials />
        <ContactForm />
        <InsightsUpdates />
        <CallToAction />
      </div>
    </>
  );
}
