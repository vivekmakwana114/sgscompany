"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import routes from "@/app/routes";

interface IndustryItem {
    id: number;
    title: string;
    description: string;
    icon: string;
}

const industriesList: IndustryItem[] = [
    {
        id: 1,
        title: "Food & Beverages",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt consectetur adipiscing elit.",
        icon: "/assets/icon/food.svg",
    },
    {
        id: 2,
        title: "Pharmaceuticals",
        description: "",
        icon: "/assets/icon/pharma.svg",
    },
    {
        id: 3,
        title: "Cosmetics & Personal Care",
        description: "",
        icon: "/assets/icon/cosmetics.svg",
    },
    {
        id: 4,
        title: "Detergents & Cleaning",
        description: "",
        icon: "/assets/icon/cleaning.svg",
    },
];

export default function IndustryWeServe() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="relative w-full overflow-hidden">

            <div className="px-5 lg:px-12 py-12 lg:py-20 max-w-[1500px] mx-auto">

                <div className="flex items-start lg:items-center justify-between w-full">
                    <div>
                        <h5 className="text-primary text-sm tracking-wider font-medium mb-2">
                            Industries We Serve
                        </h5>
                        <h2 className="text-black text-3xl max-w-lg font-semibold leading-relaxed mb-2">
                            Delivering Chemicals that Power Every Industry
                        </h2>
                        <p className="text-secondary max-w-4xl mb-6">
                            We serve diverse industries with high-quality specialty chemicals,
                            ensuring reliable solutions for every sector.
                        </p>
                    </div>

                    <Link
                        href={routes?.industries}
                        className="hidden lg:block"
                    >
                        <button className="px-6 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition mt-5">
                            View all Industries →
                        </button>
                    </Link>
                </div>

                <Link href={routes?.industries} className="lg:hidden">
                    <button className="px-6 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition">
                        View all Industries →
                    </button>
                </Link>
            </div>

            <div className="relative w-full">

                <Image
                    src="/assets/images/industry.png"
                    alt="Industry Background"
                    width={2000}
                    height={2000}
                    className="w-full h-[450px] lg:h-[650px] object-cover"
                />

                <div
                    className="
                        absolute 
                        top-1/2 
                        right-6 
                        transform -translate-y-1/2 
                        w-[90%] 
                        md:w-[450px] 
                        lg:w-[520px]
                    "
                >
                    <div className="bg-white shadow-xl rounded-xl p-4 lg:p-6">
                        {industriesList.map((industry, index) => (
                            <div key={industry.id} className="border-b last:border-none">
                                <button
                                    onClick={() => toggle(index)}
                                    className="flex items-center justify-between w-full py-4"
                                >
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src={industry.icon}
                                            alt={industry.title}
                                            width={24}
                                            height={24}
                                        />
                                        <span className="text-lg font-semibold text-gray-900">
                                            {industry.title}
                                        </span>
                                    </div>

                                    <span className="text-xl font-bold text-gray-600">
                                        {openIndex === index ? "−" : "+"}
                                    </span>
                                </button>

                                {openIndex === index && industry.description && (
                                    <div className="px-10 pb-4 text-gray-600 text-sm leading-relaxed">
                                        {industry.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
}
