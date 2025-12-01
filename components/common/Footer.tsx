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
      name: "LinkedIn",
      icon: "/assets/icon/linkedin.svg",
      href: "https://linkedin.com",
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
      name: "YouTube",
      icon: "/assets/icon/youtube.svg",
      href: "https://youtube.com",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white border-t-4 border-purple-600">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href={routes.home} className="inline-block mb-4">
              <Image
                src="/assets/logo/logo.png"
                alt="SGS & Company"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Delivering high-quality industrial and specialty chemicals with
              decades of trusted expertise.
            </p>

            {/* Social Media */}
            <div>
              <h3 className="text-base font-semibold mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 hover:bg-purple-600 rounded-lg transition-colors duration-300"
                    aria-label={social.name}
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 md:mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors duration-300 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4 md:mb-6">Our Products</h3>
            <ul className="space-y-3">
              {products.slice(0, 6).map((product) => (
                <li key={product.name}>
                  <Link
                    href={product.href}
                    className="text-sm text-gray-400 hover:text-purple-400 transition-colors duration-300 inline-block"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={routes.products}
                  className="text-sm text-purple-400 hover:text-purple-300 font-medium transition-colors duration-300 inline-block"
                >
                  View All →
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay in Touch */}
          <div>
            <h3 className="text-lg font-semibold mb-4 md:mb-6">
              Stay in Touch
            </h3>
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-lg flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Call us</p>
                  <a
                    href="tel:+910180794595"
                    className="text-sm text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    +91-01807945957S
                  </a>
                  <br />
                  <a
                    href="tel:+919727710583"
                    className="text-sm text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    +91-9727710583
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-lg flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Email us</p>
                  <a
                    href="mailto:sales@sgscompany.in"
                    className="text-sm text-gray-300 hover:text-purple-400 transition-colors"
                  >
                    sales@sgscompany.in
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-lg flex-shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Visit us</p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Mr. Sanjay Rupala
                    <br />
                    A2/57, Shreeji Vila Duplex 1,
                    <br />
                    Near Vaikunth-2, New VIP Road,
                    <br />
                    Sayajigunj, Vadodara - 390018,
                    <br />
                    Gujarat, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-gray-500 text-center md:text-left">
              © Copyright {currentYear} SGS & Company Inc. All rights reserved.
            </p>

            {/* Design Credit */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <Link
                href={routes.terms}
                className="hover:text-purple-400 transition-colors"
              >
                Terms of Service
              </Link>
              <span>|</span>
              <Link
                href={routes.privacyPolicy}
                className="hover:text-purple-400 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Design Credit */}
          <p className="text-xs text-gray-600 text-center mt-4">
            Design and Develop by{" "}
            <a
              href="https://invennico.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              INVENNICO TECHNOLOGIES PVT LTD
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
