"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import { MobileDropdown } from "./MobileDropdown";
import { ChevronDown, ChevronUp } from "lucide-react";

interface MobileMenuProps {
  onClose: () => void;
}

const navBarItems = [
  { label: "Industries We Serve", href: routes?.home, dropdown: true },
  { label: "Our Products", href: routes?.products, dropdown: true },
  { label: "Industry Updates", href: routes?.blog, dropdown: false },
  { label: "FAQ's", href: routes?.faq, dropdown: false },
  { label: "About SGS", href: routes?.about, dropdown: false },
  { label: "Contact Us", href: routes?.contact, dropdown: false },
];

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (label: string) => {
    setOpenSection((prev) => (prev === label ? null : label));
  };

  return (
    <div className="fixed inset-0 top-14 md:top-16 bg-white z-40 overflow-y-auto">
      <nav className="flex flex-col min-h-full">
        {navBarItems.map((item) => (
          <div key={item.label} className="w-full border-b border-gray-200">
            {item.dropdown ? (
              <>
                <button
                  className="w-full px-4 py-4 flex justify-between items-center text-secondary font-semibold hover:bg-gray-50 active:bg-gray-100"
                  onClick={() => toggle(item.label)}
                >
                  <span className="font-heading text-base">{item.label}</span>
                  {openSection === item.label ? (
                    <ChevronUp size={20} className="text-primary" />
                  ) : (
                    <ChevronDown size={20} className="text-secondary" />
                  )}
                </button>

                {openSection === item.label && (
                  <div className="bg-gray-50">
                    <MobileDropdown label={item.label} onNavigate={onClose} />
                  </div>
                )}
              </>
            ) : (
              <Link
                href={item.href}
                onClick={onClose}
                className="w-full px-4 py-4 block text-secondary font-semibold hover:bg-gray-50 active:bg-gray-100"
              >
                <span className="font-heading text-base">{item.label}</span>
              </Link>
            )}
          </div>
        ))}

        <div className="px-4 py-6 mt-auto">
          <button
            onClick={() => {
              onClose();
              window.dispatchEvent(new CustomEvent("openQuoteModal"));
            }}
            className="w-full bg-primary text-white text-center py-3 rounded-md font-medium hover:bg-primary/90 active:bg-primary/80 transition-colors"
          >
            <span className="flex items-center justify-between px-1 gap-2 font-heading">
              Get a Quote
              <Image
                src="/assets/icon/arrowRight.svg"
                width={20}
                height={20}
                alt="Get a Quote"
              />
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
