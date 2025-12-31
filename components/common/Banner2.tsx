"use client";
import Image from "next/image";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href: string;
}

interface Banner2Props {
  image?: string;
  rightImage?: string;
  title: string;
  subtitle?: React.ReactNode;
  breadcrumbs: Breadcrumb[];
}

export default function Banner2({
  image,
  rightImage,
  title,
  subtitle,
  breadcrumbs,
}: Banner2Props) {
  return (
    <div
      className={`relative w-full ${
        rightImage
          ? "h-auto min-h-[600px] md:h-[520px]"
          : "h-[450px] md:h-[520px]"
      } overflow-hidden ${!image ? "bg-dark-sec" : ""}`}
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
          <nav className="flex items-center gap-1 text-[12px] md:text-sm whitespace-nowrap">
            {breadcrumbs.map((breadcrumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              // Determine if it's an industries slug page based on the last breadcrumb's href
              const isIndustriesSlugPage =
                isLast && breadcrumb.href.includes("/industries/");

              const textColorClass =
                isLast && !isIndustriesSlugPage
                  ? "text-black"
                  : image
                  ? "text-white"
                  : "text-secondary";

              return (
                <span key={index} className="flex items-center gap-1">
                  <Link
                    href={breadcrumb.href}
                    className={`hover:underline ${textColorClass}`}
                  >
                    {breadcrumb.label}
                  </Link>
                  {!isLast && (
                    <span className={image ? "text-white" : "text-secondary"}>
                      /
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        </div>

        <div
          className={`px-4 md:px-10 flex-1 flex ${
            rightImage ? "flex-col md:flex-row gap-6 md:gap-8 lg:gap-12" : ""
          } items-center`}
        >
          {rightImage && (
            <div className="flex flex-1 items-center justify-center w-full md:max-w-md lg:max-w-lg order-1 md:order-2">
              <div className="relative w-full h-48 md:h-80 lg:h-96">
                <Image
                  src={rightImage}
                  alt={`${title} illustration`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          )}

          <div
            className={`flex flex-col justify-center ${
              rightImage ? "flex-1 order-2 md:order-1" : "flex-1"
            }`}
          >
            <h1
              className={`font-heading font-semibold ${
                rightImage ? "text-2xl md:text-4xl" : "text-3xl md:text-5xl"
              } mb-4 ${image ? "text-white" : "text-black"}`}
            >
              {title}
            </h1>
            {subtitle && (
              <div
                className={`text-base md:text-lg ${
                  rightImage ? "max-w-full" : "max-w-3xl"
                } ${image ? "text-white opacity-90" : "text-secondary"}`}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
