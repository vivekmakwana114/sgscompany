"use client";
import AboutInfo from '@/components/common/AboutInfo';
import Banner from '@/components/common/Banner';
import ContactForm from '@/components/common/ContactForm';
import Partnership from '@/components/common/Partnership';
import StatisticContainer from '@/components/common/StatisticContainer';
import WhyChooseUs from '@/components/common/WhyChooseUs';
import CompanyValues from '@/components/others/CompanyValues';
import FounderMessage from '@/components/others/FounderMessage';
import Sustainability from '@/components/others/Sustainability';

const aboutPageBanner = [
  {
    image: "/assets/banner/aboutPageBanner.png",
    title: "Trusted Chemical Partner for Industrial Growth",
    subtitle: "Delivering certified, high-performance chemicals across industries since, 1988.",
    buttonPrimary: "Explore More",
    titleColor: "text-black",
    subTitleColor: "text-secondary",
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "about-section",

  },
  {
    image: "/assets/banner/wildNatureBanner.png",
    title: "Premium Industrial Solutions",
    subtitle: "We ensure quality, consistency, and reliability.",
    titleColor: "text-black",
    subTitleColor: "text-secondary",
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "about-section",
  }
] as const;

const companyOverviewData = {
  factoryImage: "/assets/images/sgs.png",
  sectionLabel: "Company Overview",
  heading: <>Bringing Quality Chemicals <br /> Closer to Every Industry</>,
  description:
    <>Founded with a vision to bridge the gap between global manufacturers and local industries, SGS & Company has grown into one of Gujarat&apos;s trusted chemical suppliers.<br /><br/> Founded with a vision to bridge the gap between global manufacturers and local industries, SGS & Company has grown into one of Gujara&apos;s trusted chemical suppliers.<br /><br/> We specialize in a wide range of industrial and specialty chemicals serving sectors such as textiles, pharmaceuticals, construction, agriculture, and water treatment.<br /> <br/>Our focus is simple — deliver reliable products, maintain transparent relationships, and support clients with the right technical guidance every time.<br /><br/> Our focus is simple — deliver reliable products, maintain transparent relationships, and support clients with the right technical guidance every time.</>,

};
const AboutUsPage = () => {
  return (
    <>
      <div className="relative">
        <Banner slides={[...aboutPageBanner]} />;
        <div id='about-section'><AboutInfo data={companyOverviewData} /></div>
        <StatisticContainer/>
        <CompanyValues/>
        <Partnership/>
        <WhyChooseUs/>
        <FounderMessage/>
        <Sustainability/> 
        <ContactForm/>
      </div>
    </>
  )
}

export default AboutUsPage;