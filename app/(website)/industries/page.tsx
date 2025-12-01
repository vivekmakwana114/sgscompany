"use client";
import Banner from '@/components/common/Banner';
import StatisticContainer from '@/components/common/StatisticContainer';

const industriesPageBanner = [
  {
    image: "/assets/banner/industryPageBanner.jpg",
    title: "Chemistry That Powers Every Industry",
    subtitle: "From manufacturing to agriculture, our products are engineered to deliver performance, consistency, and safety in every application.",
    buttonPrimary: "View Industry Solutions",
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "industry-section",

  },
  {
    image: "/assets/banner/wildNatureBanner.png",
    title: "Premium Industrial Solutions",
    subtitle: "We ensure quality, consistency, and reliability.",
    buttonPrimary: "View Industry Solutions",
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "industry-section",
  }
] as const;
const IndustriesMainPage = () => {
  return (
    <>
      <div className="relative">
        <Banner slides={[...industriesPageBanner]} />;
        <div id='industry-section'>Second Section</div>
        <StatisticContainer />
      </div>
    </>
  )
}

export default IndustriesMainPage