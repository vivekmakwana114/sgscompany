"use client";
import Image from "next/image";

interface BulletItem {
  title?: string;
  text: string;
}

interface LegalSectionProps {
  heading?: string;
  paragraphs?: string[];
  bullets?: BulletItem[];
}

export default function LegalSection({
  heading,
  paragraphs,
  bullets,
}: LegalSectionProps) {
  return (
    <div className="mb-6">
      <h2 className="text-xl md:text-2xl font-semibold mb-2 text-black">
        {heading}
      </h2>

      {paragraphs?.map((para, i) => (
        <p key={i} className="text-secondary leading-relaxed mb-2 text-[15px]">
          {para}
        </p>
      ))}

      {bullets && (
        <ul className="space-y-2">
          {bullets.map((b, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-secondary text-[15px]"
            >
              <Image
                src="/assets/icon/bullet_point.svg"
                alt="bullet"
                className="mt-[7px] shrink-0"
                width={8}
                height={8}
              />
              <div className="w-auto md:w-[70%]">
                <span className="text-black font-semibold whitespace-nowrap">
                  {b.title}
                </span>
                <span className={`${b.title ? "pl-2" : ""} text-secondary`}>
                  {b.text}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
