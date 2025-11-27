"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";
import { Dropdown } from "./Dropdown";
import { ChevronDown } from "lucide-react";

interface MobileMenuProps {
    onClose: () => void;
}

const navBarItems = [
    { label: "Industries We Serve", href: routes.home, dropdown: true },
    { label: "Our Products", href: routes.products, dropdown: true },
    { label: "Industry Updates", href: routes.industriesUpdates, dropdown: false },
    { label: "About SGS", href: routes.about, dropdown: false },
    { label: "Contact Us", href: routes.contact, dropdown: false },
];

export default function MobileMenu({ onClose }: MobileMenuProps) {
    const [openSection, setOpenSection] = useState<string | null>(null);

    const toggle = (label: string) => {
        setOpenSection(prev => (prev === label ? null : label));
    };

    return (
        <div className="w-full bg-white border-t shadow-md md:hidden">

            <nav className="flex flex-col px-5 py-4">

                {navBarItems.map((item) => (
                    <div key={item.label} className="w-full">

                        {item.dropdown ? (
                            <>
                                <button
                                    className="w-full py-3 flex justify-between items-center text-secondary font-semibold border-b"
                                    onClick={() => toggle(item.label)}
                                >
                                    {item.label}
                                    {/* <Image
                                        src="/assets/icon/arrowDown.svg"
                                        width={18}
                                        height={18}
                                        alt="open"
                                        className={`${openSection === item.label ? "rotate-180" : ""} transition`}
                                    /> */}
                                    <ChevronDown size={16} />
                                </button>

                                {openSection === item.label && (
                                    <div className="pl-2 py-2">
                                        <Dropdown label={item.label} />
                                    </div>
                                )}
                            </>
                        ) : (
                            <Link
                                href={item.href}
                                onClick={onClose}
                                className="w-full py-3 block border-b text-secondary font-semibold"
                            >
                                {item.label}
                            </Link>
                        )}
                    </div>
                ))}

                <button
                    onClick={() => {
                        onClose();
                        window.dispatchEvent(new CustomEvent("openQuoteModal"));
                    }}
                    // onClick={onClose}
                    className="mt-4 bg-primary text-white text-center py-3 rounded-md font-medium"
                >
                    <span className="flex items-center gap-2">
                        Get a Quote
                        <span>
                            <Image src="/assets/icon/arrowRight.svg" width={20} height={20} alt="Get a Quote" />
                        </span>
                    </span>
                </button>
            </nav>
        </div>
    );
}
