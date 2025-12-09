"use client";
import Banner from "@/components/common/Banner";
import routes from "../routes";
import Link from "next/link";
import Image from "next/image";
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
      title: "Reliable Chemical Solutions for Every Industry - Shivam Again",
      subtitle:
        "SGS & Company is a trusted distributor of specialty and industrial chemicals, delivering quality, compliance, and on-time supply to businesses across India.",
      buttonPrimary: "Get a Quote",
      buttonSecondary: "Explore Products",
      buttonSecondaryTarget: routes?.products,
      titleColor: "text-white",
      buttonPrimaryAction: "openQuote",
      buttonSecondaryAction: "link",
    },
    {
      image: "/assets/banner/wildNatureBanner.png",
      title: "Premium Industrial Solutions",
      subtitle: "We ensure quality, consistency, and reliability.",
      buttonSecondary: "Explore Products",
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
        Supplying Trust, Delivering <br /> Excellence
      </>
    ),
    description:
      "SGS & Company is a trusted distributor of specialty chemicals and raw materials, serving industries across India with unmatched reliability and quality. With decades of expertise, we have built a reputation for being more than just a supplier — we are a partner in our clients' growth. Our wide product portfolio, backed by strong global partnerships, ensures that businesses receive the right solutions, on time, every time.",
    buttonText: "Explore more About Us →",
    buttonLink: routes?.about,
  };

  return (
    <>
      <div className="relative">
        <Banner slides={[...homePageBanner]} />;
        <AboutInfo data={aboutInfoData} />
        <StatisticContainer />
        <IndustryWeServe />
        <OurProduct
          title="Specialty Chemicals for Every Need"
          subtitle="From raw materials to advanced formulations, our product range delivers performance, quality, and reliability for all industries."
        />
        <Partnership />
        <WhyChooseUs />
        <Testimonials />
        <ContactForm />
        <InsightsUpdates />
        <CallToAction />

        {/* Whatsapp floating icon */}
        <Link
          href="https://wa.me/919999999999"
          target="_blank"
          className="fixed z-50 flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-[#4BAE4F] text-white shadow-lg hover:bg-[#4BAE4F]/80 rounded-full transition bottom-4 right-4 md:bottom-28 md:right-6"
        >
          <Image
            src="/assets/icon/whatsapp.svg"
            alt="Whatsapp"
            width={24}
            height={24}
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
          <span className="hidden sm:inline text-sm font-medium">
            Let&apos;s Connect
          </span>
        </Link>
      </div>
    </>
  );
}
