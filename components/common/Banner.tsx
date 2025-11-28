"use client";
import { useState } from "react";
import Image from "next/image";
import QuoteModal from "./QuoteModal";
import routes from "@/app/routes";

interface Slide {
    image: string;
    title: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
    buttonPrimary?: string;
    buttonSecondary?: string;
    buttonSecondaryLink?: string;
    titleColor?: string;
    subTitleColor?: string,
    buttonPrimaryAction?: "openQuote" | "scrollTo" | "link";
    buttonPrimaryTarget?: string;
    buttonSecondaryAction?: "openQuote" | "scrollTo" | "link";
    buttonSecondaryTarget?: string;

}

export default function Banner({ slides }: { slides: Slide[] }) {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () =>
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    const slide = slides[current];
    const [quoteModalOpen, setQuoteModalOpen] = useState(false);

    const fallBackBanner = "/assets/banner/wildNatureBanner.png";

    const handleAction = (action?: string, target?: string) => {
        if (!action) return;

        // directly open the quoteform
        if (action === "openQuote") {
            setQuoteModalOpen(true);
        }

        // scroll to particular section
        if (action === "scrollTo" && target) {
            const el = document.getElementById(target);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }

        // redirect to link
        if (action === "link" && target) {
            window.location.href = target;
        }
    };


    return (
        <div className="relative w-full min-h-screen sm:min-h-[600px] md:min-h-[650px] lg:min-h-screen overflow-hidden pb-14 bg-art-board">

            <Image
                src={slide?.image || fallBackBanner}
                alt="banner"
                fill
                priority
                className="object-cover"
            />

            {/* <div className="absolute inset-0 bg-black/20"></div> */}

            <div className="relative inset-0 flex items-center pt-[140px]">
                <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <h1 className={`font-heading font-medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-3 sm:mb-4 ${slide?.titleColor || "text-white"} `}>
                            {slide.title}
                        </h1>

                        {slide.subtitle && (
                            <p className={`text-sm sm:text-base md:text-lg pt-3 opacity-90 mb-2 sm:mb-4 max-w-2xl ${slide?.subTitleColor || "text-white"}`}>
                                {slide.subtitle}
                            </p>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-fit">
                            {slide.buttonPrimary && (
                                <button
                                    onClick={() =>
                                        handleAction(slide.buttonPrimaryAction, slide.buttonPrimaryTarget)
                                    }
                                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-md font-medium transition bg-primary text-white hover:bg-primary/80 whitespace-nowrap text-sm sm:text-base"
                                >
                                    <span className="flex items-center gap-2">
                                        {slide.buttonPrimary}
                                        <span className="hidden md:flex">
                                            <Image
                                                src="/assets/icon/arrowRight.svg"
                                                width={20}
                                                height={20}
                                                alt="arrow"
                                            />
                                        </span>
                                    </span>
                                </button>
                            )}

                            {slide.buttonSecondary && (
                                <button
                                    onClick={() =>
                                        handleAction(slide.buttonSecondaryAction, slide.buttonSecondaryTarget)
                                    }
                                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold hover:bg-white/10 transition border border-primary text-primary text-sm sm:text-base whitespace-nowrap text-center"
                                >
                                    <span className="flex items-center gap-2 justify-center">
                                        {slide.buttonSecondary}
                                        {(routes?.home && <span className="hidden md:flex">
                                            <Image
                                                src="/assets/icon/explore_products.svg"
                                                width={20}
                                                height={20}
                                                alt="explore"
                                            />
                                        </span>)}

                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-4 sm:bottom-4 left-4 sm:left-auto right-auto sm:right-6 flex gap-2 sm:gap-3 z-20 ">
                <button
                    onClick={prevSlide}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 transition text-white flex items-center justify-center rounded text-lg"
                    aria-label="Previous slide"
                >
                    ←
                </button>
                <button
                    onClick={nextSlide}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 transition text-white flex items-center justify-center rounded text-lg"
                    aria-label="Next slide"
                >
                    →
                </button>
            </div>

            <QuoteModal open={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
        </div>
    );
}