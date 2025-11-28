"use client";
import routes from '@/app/routes';
import Banner from '@/components/common/Banner';

const productPageBanner = [
  {
    image: "/assets/banner/productPageBanner.png",
    title: "Reliable Chemical Solutions for Every Industry",
    subtitle: "SGS & Company is a trusted distributor of specialty and industrial chemicals, delivering quality, compliance, and on-time supply to businesses across India.",
    buttonPrimary: "View All Products",
    buttonSecondary: "Get a Quote",
    buttonSecondaryTarget: routes?.products,
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "products-section",
    buttonSecondaryAction:"openQuote"

  },
  {
    image: "/assets/banner/wildNatureBanner.png",
    title: "Premium Industrial Solutions",
    subtitle: "We ensure quality, consistency, and reliability.",
     buttonPrimary: "View All Products",
    buttonSecondary: "Get a Quote",
    buttonSecondaryTarget: routes?.products,
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "products-section",
    buttonSecondaryAction:"openQuote"
  }
] as const;

const ProductMainPage = () => {
  return (
    <>
      <div className="relative">
        <Banner slides={[...productPageBanner]} />;
        <div id='products-section'>second section</div>
      </div>
    </>
  )
}

export default ProductMainPage;