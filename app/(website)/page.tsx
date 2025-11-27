"use client";
import Banner from "@/components/common/Banner";
import routes from "../routes";
export default function Home() {

  const homePageBanner = [
    {
      image: "/assets/banner/homePageBanner.png",
      title: "Reliable Chemical Solutions for Every Industry",
      subtitle: "SGS & Company is a trusted distributor of specialty and industrial chemicals, delivering quality, compliance, and on-time supply to businesses across India.",
      buttonPrimary: "Get a Quote",
      buttonSecondary: "Explore Products",
      buttonSecondaryLink: routes?.products,
      
    },
    {
      image: "/assets/banner/wildNatureBanner.png",
      title: "Premium Industrial Solutions",
      subtitle: "We ensure quality, consistency, and reliability.",
      buttonSecondary: "Explore Products",
      buttonSecondaryLink: routes?.products,
    }
  ];

  return (
    <>
    <div className="relative">
       <Banner slides={homePageBanner} />;
    </div>
    </>
  );
}
