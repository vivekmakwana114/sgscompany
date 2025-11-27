"use client";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Dropdown } from "./Dropdown";
import { usePathname } from "next/navigation";
import routes from "@/app/routes";
import MobileMenu from "./MobileMenu";
import QuoteModal from "./QuoteModal";


const navBarItems = [
    { label: "Industries We Serve", href: routes?.home, dropdown: true },
    { label: "Our Products", href: routes?.products, dropdown: true },
    { label: "Industry Updates", href: routes?.industriesUpdates, dropdown: false },
    { label: "About SGS", href: routes?.about, dropdown: false },
    { label: "Contact Us", href: routes?.contact, dropdown: false },
];

export default function Header() {
    const pathname = usePathname();
    const isHome = pathname === routes?.home;
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [quoteModalOpen, setQuoteModalOpen] = useState(false);


    useEffect(() => {
        if (!isHome) return;

        const handleScroll = () => {
            setScrolled(window?.scrollY > 100);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isHome]);

    useEffect(() => {
        const handler = () => setQuoteModalOpen(true);
        window.addEventListener("openQuoteModal", handler);

        return () => window.removeEventListener("openQuoteModal", handler);
    }, []);


    const headerClasses =
        isHome && !scrolled
            ? "bg-transparent text-white fixed top-0 left-0 w-full z-50"
            : "bg-art-board text-secondary shadow-sm";

    const textColor =
        isHome && !scrolled
            ? "text-white hover:text-white/80"
            : "text-secondary hover:text-primary";

    const showDarkLogo = !(isHome && !scrolled);

    return (
        <header className={`${headerClasses} w-full fixed top-0 left-0 z-50 transition-colors duration-300`}>
            <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-6 lg:px-8 h-14 md:h-[84px] lg:gap-10 xl:gap-16">


                <Link href={routes?.home} className="flex-1 flex items-center">
                    <Image
                        src={
                            showDarkLogo
                                ? "/assets/icon/logo_dark.svg"
                                : "/assets/icon/logo_white.svg"
                        }
                        alt="Company Logo"
                        width={60}
                        height={60}
                        className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 object-contain"
                    />
                </Link>

                <nav className="hidden lg:flex font-heading flex-1 justify-center whitespace-nowrap">
                    <div className="flex gap-6">
                        {navBarItems?.map((item) => (
                            <div
                                key={item.href}
                                className="relative"
                                onMouseEnter={() => setOpenDropdown(item?.label)}
                                onMouseLeave={() => setOpenDropdown(null)}
                            >
                                {item?.dropdown ? (
                                    <button className={`flex items-center gap-1 font-semibold ${textColor}`}>
                                        {item?.label}
                                        <ChevronDown size={16} />
                                    </button>
                                ) : (
                                    <Link href={item?.href} className={`font-semibold ${textColor}`}>
                                        {item?.label}
                                    </Link>
                                )}

                                {item?.dropdown && openDropdown === item?.label && (
                                    <div className="absolute left-0 top-full">
                                        <Dropdown label={item?.label} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </nav>

                <div className="flex-1 flex justify-end items-center gap-3">
                    <button
                        onClick={() => setQuoteModalOpen(true)}
                        className="px-4 py-2 rounded-md font-medium transition bg-primary text-white hover:bg-primary/80 whitespace-nowrap text-sm md:text-base"
                    >
                        <span className="flex items-center gap-2">
                            Get a Quote
                            <span className="hidden md:flex">
                                <Image src="/assets/icon/arrowRight.svg" width={20} height={20} alt="Get a Quote" />
                            </span>
                        </span>
                    </button>

                    <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        <Image
                            src="/assets/icon/hamburger_white.svg"
                            width={28}
                            height={28}
                            alt="menu"
                            className={isHome && !scrolled ? "" : "invert"}
                        />
                    </button>
                </div>

            </div>
            {mobileMenuOpen && (
                <MobileMenu onClose={() => setMobileMenuOpen(false)} />
            )}
    
            <QuoteModal open={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />

        </header>
    );
}
