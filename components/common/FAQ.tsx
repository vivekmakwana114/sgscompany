"use client";
import React, { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData = [
  {
    id: 1,
    question: "Q: What information should I include in my inquiry?",
    answer:
      "For the fastest response, please include: your company name, contact details, specific chemicals needed, required quantities, delivery location, and timeline. Any technical specifications or grade requirements are also helpful.",
  },
  {
    id: 2,
    question: "Q: How quickly do you respond to inquiries?",
    answer:
      "We respond to all inquiries within 24 hours during business days. Urgent requests receive priority attention, often within 2-4 hours.",
  },
  {
    id: 3,
    question: "Q: I need chemicals urgently. Can you help?",
    answer:
      "Absolutely. Call us directly at +91 9727710583 for urgent requirements. For stocked items, we can arrange same-day or next-day dispatch.",
  },
  {
    id: 4,
    question: "Q: What areas do you deliver to?",
    answer:
      "While based in Vadodara, Gujarat, we deliver across India through our logistics network. We regularly serve clients in Gujarat, Maharashtra, Rajasthan, Karnataka, Tamil Nadu, Haryana, Uttar Pradesh and major states of India.",
  },
  {
    id: 5,
    question: "Q: Do you handle international inquiries?",
    answer:
      "Yes, we do serve the International market. We export to Singapore, UAE, Kenya, Africa and across the globe. However, we can discuss specific international requirements on a case-by-case basis.",
  },
  {
    id: 6,
    question: "Q: Can I get technical support for chemical applications?",
    answer:
      "Yes. Our team includes chemical engineers who can provide guidance on product selection, handling, safety protocols, and application requirements.",
  },
  {
    id: 7,
    question: "Q: Can I visit your facility to see the warehouse?",
    answer:
      "Yes! We welcome facility visits. Please schedule an appointment by calling +91 9727710583 so we can ensure our team is available to assist you properly.",
  },
  {
    id: 8,
    question: "Q: Do you provide product samples?",
    answer:
      "Yes, we can provide samples for evaluation. Contact us with your specific requirements, and we'll arrange sample delivery.",
  },
];

export default function FAQ({ items = faqData }: { items?: FAQItem[] }) {
  const [openId, setOpenId] = useState<number | null>(1);

  const pathname = usePathname();
  const IsFAQPage = pathname.includes("/faq");

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full px-4 md:px-10 pb-5 bg-art-board">
      {!IsFAQPage && (
        <>
          <p className="text-sm text-primary font-medium tracking-wide mb-2">
            <span className="flex items-end">
              FAQ&apos;s
              <Image
                src="/assets/icon/horizontal_black.svg"
                alt="line"
                width={40}
                height={40}
                className="ml-1 pb-1"
              />
            </span>
          </p>

          <h2 className="font-heading text-black text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>

          <p className="font-desc text-secondary max-w-3xl mb-10">
            Common Questions About Reaching Us
          </p>
        </>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-md overflow-hidden transition-all duration-300 bg-dark-sec`}
          >
            <button
              onClick={() => toggleFAQ(item.id)}
              className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
            >
              <span className="font-heading text-lg font-semibold text-black/80">
                {item.question}
              </span>
              <span
                className={`text-2xl font-light ml-4 ${
                  openId === item.id ? "text-secondary" : "text-black"
                }`}
              >
                {openId === item.id ? "−" : "+"}
              </span>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openId === item.id
                  ? "max-h-96 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-5 pb-5 text-secondary text-sm leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
