"use client";
import Banner from '@/components/common/Banner';
import ContactForm from '@/components/common/ContactForm';
import FAQ from '@/components/common/FAQ';
import Footer from '@/components/common/Footer';
import IndustriesGrid from '@/components/common/IndustriesGrid';
import StatisticContainer from '@/components/common/StatisticContainer';
import WhyChooseUs from '@/components/common/WhyChooseUs';
import CallToAction2 from '@/components/others/CallToAction2';

const industriesPageBanner = [
  {
    image: "/assets/banner/industryPageBanner.png",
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
        <Banner slides={[...industriesPageBanner]} />
        <div className='p-0' id='industry-section'><IndustriesGrid/></div>
        <StatisticContainer />
        <CallToAction2/>
        <WhyChooseUs/>
        <ContactForm/>
        <FAQ/>
      </div>
    </>
  )
}

export default IndustriesMainPage