"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: routes.home },
    { name: "Industries We Serve", href: routes.industries },
    { name: "About Us", href: routes.about },
    { name: "FAQ", href: routes.faq },
    { name: "Blogs", href: routes.blog },
    { name: "Contact Us", href: routes.contact },
  ];

  const products = [
    { name: "Caustic Soda Flakes", href: routes.products },
    { name: "Soda Ash Light", href: routes.products },
    { name: "Urea Prill", href: routes.products },
    { name: "Sodium Bicarbonate", href: routes.products },
    { name: "Calcium Chloride", href: routes.products },
    { name: "Sodium Nitrate", href: routes.products },
    { name: "Potassium Chloride", href: routes.products },
    { name: "Aluminium Sulphate", href: routes.products },
    { name: "Sodium Sulphate", href: routes.products },
  ];

  const socialLinks = [
    {
      name: "Whatsapp",
      icon: "/assets/icon/whatsapp_white.svg",
      href: "https://whatsapp.com",
    },
    {
      name: "Facebook",
      icon: "/assets/icon/facebook.svg",
      href: "https://facebook.com",
    },
    {
      name: "Instagram",
      icon: "/assets/icon/instagram.svg",
      href: "https://instagram.com",
    },
    {
      name: "X",
      icon: "/assets/icon/x.svg",
      href: "https://x.com",
    },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[60px] pt-[48px] pb-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10">
          {/* Company Info - 3 cols */}
          <div className="lg:col-span-3">
            <Link href={routes.home} className="inline-block mb-4">
              <Image
                src="/assets/icon/logo_white.svg"
                alt="SGS Company"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="font-heading text-sm text-white leading-relaxed mb-6">
              Delivering high-quality industrial and specialty chemicals with
              decades of trusted expertise.
            </p>

            {/* Social Media */}
            <div>
              <h3 className="text-base md:pt-13 pt-4 font-semibold mb-4 text-primary">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors duration-300 hover:text-white/80"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={20}
                      height={20}
                      className="w-10 h-10"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links - 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-lg text-primary font-medium mb-4 md:mb-6">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white hover:text-white/50 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products - 4 cols (2 columns internal) */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-lg text-primary font-medium mb-4 md:mb-6">
              Our Products
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {products.slice(0, 9).map((product) => (
                <div key={product.name}>
                  <Link
                    href={product.href}
                    className="text-sm text-white hover:text-white/50 transition-colors duration-300 inline-block"
                  >
                    {product.name}
                  </Link>
                </div>
              ))}
              <div className="flex items-center">
                <Link
                  href={routes.products}
                  className="text-sm text-primary hover:text-primary/50 font-medium transition-colors duration-300 inline-block"
                >
                  View All
                </Link>
              </div>
            </div>
          </div>

          {/* Stay in Touch - 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-lg text-primary font-medium mb-4 md:mb-6">
              Stay in Touch
            </h3>
            <ul className="space-y-4">
              {/* Phone 1 */}
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/icon/call.svg"
                    alt="Phone"
                    className="w-full h-full object-contain"
                  />
                </div>
                <a
                  href="tel:+9108079459575"
                  className="text-sm text-gray-300 hover:text-primary transition-colors"
                >
                  +91-08079459575
                </a>
              </li>
              {/* Phone 2 */}
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/icon/call.svg"
                    alt="Phone"
                    className="w-full h-full object-contain"
                  />
                </div>
                <a
                  href="tel:+919727710583"
                  className="text-sm text-gray-300 hover:text-primary transition-colors"
                >
                  +91-9727710583
                </a>
              </li>
              {/* Email */}
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/icon/email.svg"
                    alt="Email"
                    className="w-full h-full object-contain"
                  />
                </div>
                <a
                  href="mailto:sales@sgscompany.in"
                  className="text-sm text-gray-300 hover:text-primary transition-colors"
                >
                  sales@sgscompany.in
                </a>
              </li>
              {/* Contact Person */}
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/icon/user.svg"
                    alt="User"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-sm text-gray-300">Mr. Sanjay Rupala</span>
              </li>
              {/* Address */}
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center shrink-0 mt-1">
                  <Image
                    width={20}
                    height={20}
                    src="/assets/icon/location.svg"
                    alt="Location"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-sm text-gray-300 leading-relaxed truncate">
                  A2/57, Shreeji Vila Duplex 1,
                  <br />
                  Near Vaikunth 2, New VIP Road, Sayajigunj, Vadodara - 390018,
                  Gujarat, India
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col xl:flex-row justify-between items-center gap-4">
            {/* Left Side: Copyright + Design Credit */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-4 text-left">
              <p className="text-[10px] md:text-sm text-white">
                <span className="text-primary">©</span>{" "}
                <span className="font-medium text-secondary">
                  Copyright {currentYear} SGS & Company Inc. All rights
                  reserved.
                </span>
              </p>
              <span className="hidden lg:inline text-secondary">|</span>
              <p className="text-[10px] md:text-xs pt-1 text-secondary font-medium">
                Design and Develop by{" "}
                <a
                  href="https://invennico.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  INVENNICO TECHNOLOGIES PVT LTD
                </a>
              </p>
            </div>

            {/* Right Side: Links */}
            <div className="flex flex-wrap items-center gap-2 md:gap-4 text-[10px] md:text-sm text-white">
              <Link
                href={routes.terms}
                className="text-secondary font-medium hover:text-white/50 transition-colors"
              >
                Terms of Service
              </Link>
              <span className="text-secondary">|</span>
              <Link
                href={routes.privacyPolicy}
                className="text-secondary font-medium hover:text-white/50 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
