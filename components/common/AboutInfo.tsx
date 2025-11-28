import Image from "next/image";
import Link from "next/link";

export interface AboutInfoData {
    factoryImage: string;
    warehouseImage?: string;
    sectionLabel: string;
    heading: React.ReactNode;
    description: React.ReactNode;
    buttonText?: string;
    buttonLink?: string;

    showWarehouseImage?: boolean;
    showButton?: boolean;
}

interface AboutInfoProps {
    data: AboutInfoData;
}

const AboutInfo = ({ data }: AboutInfoProps) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 px-6 md:px-12 lg:px-15 py-10">

            <div className="order-1 lg:order-2">
                <Image
                    src={data?.factoryImage}
                    alt="factory"
                    width={900}
                    height={600}
                    className="rounded-md object-cover w-full"
                />
            </div>

            <div className="flex flex-col order-2 lg:order-1">

                {data.showWarehouseImage !== false && data.warehouseImage && (
                    <div className="order-1 lg:order-3 mt-4 lg:mt-[110px]">
                        <Image
                            src={data.warehouseImage}
                            alt="warehouse"
                            width={600}
                            height={400}
                            className="rounded-md object-cover w-full"
                        />
                    </div>
                )}

                <div className="order-2 lg:order-1">
                    <p className="text-sm text-primary font-medium tracking-wide">
                        <span className="flex items-end mt-2">
                            {data?.sectionLabel}
                            <Image
                                src="/assets/icon/horizontal_black.svg"
                                alt="line"
                                width={40}
                                height={40}
                                className="ml-1 pb-1"
                            />
                        </span>
                    </p>

                    <h2 className="text-3xl text-black md:text-4xl font-bold mt-2 leading-snug">
                        {data?.heading}
                    </h2>

                    <p className="space-y-4 text-secondary mt-4 leading-relaxed">
                        {data?.description}
                    </p>

                    {data.showButton !== false && data.buttonLink && (
                        <Link href={data.buttonLink}>
                            <button className="mt-4 bg-primary text-white font-medium px-2 py-3 rounded-md w-fit hover:bg-primary/90 transition">
                                {data.buttonText}
                            </button>
                        </Link>
                    )}
                </div>
            </div>

        </div>

    );
};

export default AboutInfo;


