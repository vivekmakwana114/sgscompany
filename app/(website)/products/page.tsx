"use client";
import routes from "@/app/routes";
import Banner from "@/components/common/Banner";
import ContactForm from "@/components/common/ContactForm";
import FAQ from "@/components/common/FAQ";
import Footer from "@/components/common/Footer";
import OurProduct from "@/components/common/OurProduct";
import Partnership from "@/components/common/Partnership";
import Testimonials from "@/components/common/Testimonials";
import WhyChooseUs from "@/components/common/WhyChooseUs";
import CallToAction2 from "@/components/others/CallToAction2";

const productPageBanner = [
  {
    image: "/assets/banner/productPageBanner.png",
    title: "Reliable Chemical Solutions for Every Industry",
    subtitle:
      "SGS & Company is a trusted distributor of specialty and industrial chemicals, delivering quality, compliance, and on-time supply to businesses across India.",
    buttonPrimary: "View All Products",
    buttonSecondary: "Get a Quote",
    buttonSecondaryTarget: routes?.products,
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "products-section",
    buttonSecondaryAction: "openQuote",
  },
  // {
  //   image: "/assets/banner/wildNatureBanner.png",
  //   title: "Premium Industrial Solutions",
  //   subtitle: "We ensure quality, consistency, and reliability.",
  //   buttonPrimary: "View All Products",
  //   buttonSecondary: "Get a Quote",
  //   buttonSecondaryTarget: routes?.products,
  //   buttonPrimaryAction: "scrollTo",
  //   buttonPrimaryTarget: "products-section",
  //   buttonSecondaryAction: "openQuote",
  // },
] as const;

const ProductMainPage = () => {
  return (
    <>
      <div className="relative">
        <Banner slides={[...productPageBanner]} />
        <div id="products-section">
          <OurProduct showFilter={true} title="Specialty Chemicals for Every Need" subtitle="From raw materials to advanced formulations, our product range delivers performance, quality, and reliability for all industries." />
        </div>
        <Partnership />
        <CallToAction2 />
        <WhyChooseUs />
        <Testimonials />
        <ContactForm />
        <FAQ />
      </div>
    </>
  );
};

export default ProductMainPage;
