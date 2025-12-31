import Link from "next/link";
import Image from "next/image";

const WhatsAppButton = () => {
  return (
    <Link
      href="https://wa.me/919999999999"
      target="_blank"
      className="fixed z-50 flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-[#4BAE4F] text-white shadow-lg hover:bg-[#4BAE4F]/80 rounded-full transition bottom-4 right-4 md:bottom-28 md:right-6"
    >
      <Image
        src="/assets/icon/whatsapp.svg"
        alt="Whatsapp"
        width={24}
        height={24}
        className="w-4 h-4 sm:w-5 sm:h-5"
      />
      <span className="hidden sm:inline text-sm font-medium">
        Let&apos;s Connect
      </span>
    </Link>
  );
};

export default WhatsAppButton;
