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
    question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 2,
    question: "Phasellus eget leo a est tincidunt tincidunt non nec erat.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    question: "Vivamus lacinia odio vitae vestibulum.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 4,
    question: "Curabitur id sapien vitae lectus sollicitudin dictum.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 5,
    question: "Sed at lacus in nisi pulvinar tempor.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 6,
    question: "Curabitur id sapien vitae lectus sollicitudin dictum.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 7,
    question: "Sed at lacus in nisi pulvinar tempor.",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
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
            We cater to a multitude of sectors, providing specialized chemical
            solutions that drive success and innovation.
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
