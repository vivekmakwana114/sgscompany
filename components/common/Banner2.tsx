"use client";
import Image from "next/image";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href: string;
}

interface Banner2Props {
  image?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
}

export default function Banner2({
  image,
  title,
  subtitle,
  breadcrumbs,
}: Banner2Props) {
  return (
    <div
      className={`relative w-full h-[350px] md:h-[520px] overflow-hidden ${
        !image ? "bg-dark-sec" : ""
      }`}
    >
      {image && (
        <Image
          src={image}
          alt={title}
          fill
          priority
          className="object-cover brightness-75"
        />
      )}

      <div className="relative h-full flex flex-col justify-between pt-[78px] md:pt-[86px] pb-6 md:pb-8">
        <div className="px-4 md:px-10">
          <nav className="flex items-center gap-1 text-[10px] md:text-sm whitespace-nowrap">
            {breadcrumbs.map((breadcrumb, index) => (
              <span key={index} className="flex items-center gap-1">
                <Link
                  href={breadcrumb.href}
                  className={`hover:underline ${
                    image ? "text-white" : "text-secondary"
                  }`}
                >
                  {breadcrumb.label}
                </Link>
                {index < breadcrumbs.length - 1 && (
                  <span className={image ? "text-white" : "text-secondary"}>
                    /
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>

        <div className="px-4 md:px-10 flex flex-col justify-center flex-1">
          <h1
            className={`font-heading font-semibold text-3xl md:text-5xl mb-4 ${
              image ? "text-white" : "text-black"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-base md:text-lg max-w-3xl ${
                image ? "text-white opacity-90" : "text-secondary"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
