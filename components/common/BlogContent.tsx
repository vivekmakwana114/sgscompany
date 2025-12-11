"use client";
import Image from "next/image";

interface BulletItem {
  title?: string;
  text: string;
}

interface BlogContentProps {
  heading?: string;
  paragraphs?: string[];
  bullets?: BulletItem[];
  image?: string;
}

export default function BlogContent({
  heading,
  paragraphs,
  bullets,
  image,
}: BlogContentProps) {
  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold mb-4 text-black">
        {heading}
      </h2>

      {paragraphs?.map((para, i) => (
        <p key={i} className="text-secondary leading-relaxed mb-4 text-[15px]">
          {para}
        </p>
      ))}

      {image && (
        <div className="relative w-full h-[250px] sm:h-[400px] mb-12 rounded-2xl overflow-hidden my-8">
          <Image
            src={image}
            alt="Content Image"
            className="object-cover w-full h-full"
            fill
          />
        </div>
      )}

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
              <div className="flex-1 min-w-0">
                <span className="text-black font-semibold">{b.title}</span>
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
