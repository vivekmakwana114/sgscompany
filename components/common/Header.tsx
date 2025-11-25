"use client";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Dropdown } from "./Dropdown";
import { usePathname } from "next/navigation";
import routes from "@/app/routes";

const navBarItems = [
    { label: "Industries We Serve", href: routes?.home, dropdown: true },
    { label: "Our Products", href: routes?.products, dropdown: true },
    { label: "Industry Updates", href: routes?.industriesUpdates, dropdown: false },
    { label: "About SGS", href: routes?.about, dropdown: false },
    { label: "Contact Us", href: routes?.contact, dropdown: false },
];

export default function Header() {
    const pathname = usePathname();
    const isHome = pathname === routes.home;
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (!isHome) return;

        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [isHome]);


    const headerClasses = isHome && !scrolled
        ? "bg-transparent text-white fixed top-0 left-0 w-full z-50"
        : "bg-art-board text-secondary shadow-sm";

    const textColor = isHome && !scrolled ? "text-white hover:text-white/80" : "text-secondary hover:text-primary";

    const showDarkLogo = !(isHome && !scrolled);

    return (
        <div className={`${headerClasses} w-full fixed top-0 left-0 z-50 transition-all duration-30`}>
            <div className="max-w-7xl mx-auto flex items-center justify-center py-4 px-6">

                <div className="flex-1">
                    <Link href={routes.home} className="text-xl font-bold flex items-center gap-2">
                        <Image src={
                            showDarkLogo
                                ? "/assets/icon/logo_dark.svg"
                                : "/assets/icon/logo_white.svg"
                        } alt='Company Logo' width={80} height={80} />
                    </Link>
                </div>


                <div className="font-heading flex-1 flex justify-center whitespace-nowrap">
                    <nav className="flex gap-6">
                        {navBarItems?.map((item) => (
                            <div key={item?.href} className="relative" onMouseEnter={() => setOpenDropdown(item?.label)}
                                onMouseLeave={() => setOpenDropdown(null)}>
                                {item?.dropdown ? (
                                    <button
                                        className={`flex items-center gap-1 font-semibold ${textColor}`}>
                                        {item?.label}
                                        <ChevronDown size={16} />
                                    </button>
                                ) : (
                                    <Link
                                        href={item?.href}
                                        className={`font-semibold ${textColor}`}>
                                        {item?.label}
                                    </Link>
                                )}

                                {item?.dropdown && openDropdown === item?.label && (
                                    <Dropdown label={item?.label} />
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="font-heading flex-1 flex justify-end">
                    <Link href={routes?.getQuote} className={`px-5 py-2 rounded-md font-medium transition bg-primary text-white hover:bg-primary/80`}>
                        <span>Get a Quote</span>→
                    </Link>
                </div>
            </div>
        </div>
    )
};

