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
    title: "10+ Years of Trust in Chemical Supply",
    subtitle: "Since 2016, SGS & Company has been Gujarat's reliable partner for industrial and specialty chemicals; building lasting relationships through quality, expertise, and dependable service.",
    buttonPrimary: "Explore More",
    titleColor: "text-black",
    subTitleColor: "text-secondary",
    buttonPrimaryAction: "scrollTo",
    buttonPrimaryTarget: "about-section",
  },
] as const;

const companyOverviewData = {
  factoryImage: "/assets/images/sgs.png",
  sectionLabel: "Company Overview",
  heading: <>Who We Are</>,
  description:
    <>SGS & Company began with a simple mission: to bridge the gap between India&apos;s leading chemical manufacturers and the industries that depend on them. What started as a small chemical trading operation in Vadodara has grown into one of Gujarat&apos;s most trusted chemical suppliers in India, serving over 500 active clients across multiple sectors.<br /><br/> Every industry has unique requirements, timelines, and quality standards. We&apos;ve spent over two decades understanding these needs and building the infrastructure to consistently meet them.<br /><br/> Today, as authorized dealers for Reliance Industries, GNFC, and GACL, we supply everything from Zinc Oxide for rubber manufacturing to Sodium Bicarbonate for food processing, Bleaching Powder for water treatment, and specialty chemicals for pharmaceuticals, textiles, and beyond.<br /><br/> Our Vadodara facility maintains an extensive inventory, ensuring you get what you need when you need it.</>,

};
const AboutUsPage = () => {
  return (
    <>
      <div className="relative">
        <Banner slides={[...aboutPageBanner]} />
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