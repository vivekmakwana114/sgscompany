import Banner2 from "@/components/common/Banner2";
import ContactForm from "@/components/common/ContactForm";
import FAQ from "@/components/common/FAQ";
import React from "react";

const ContactPage = () => {
  return (
    <div>
      <Banner2
        title="Let's Start a Conversation"
        subtitle={
          <>
            At SGS & Company, we understand that every inquiry matters. Whether
            you&apos;re looking for a reliable Zinc Oxide supplier, need urgent
            Bleaching Powder delivery, or want to discuss long-term chemical
            supply partnerships, our experienced team is ready to assist.
            <br />
            <br /> We respond to all inquiries within 24 hours and provide
            detailed quotations with complete product specifications,
            certifications, and delivery timelines.
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
        rightImage="/assets/icon/listening-to-feedback.svg"
      />
      <ContactForm />
      <FAQ />
    </div>
  );
};

export default ContactPage;
