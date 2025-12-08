import Banner2 from "@/components/common/Banner2";
import ContactForm from "@/components/common/ContactForm";
import FAQ from "@/components/common/FAQ";
import React from "react";

const ContactPage = () => {
  return (
    <div>
      <Banner2
        title="We're here to help you"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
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
