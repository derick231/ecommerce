import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start rounded-lg bg-gray-800 p-8 gap-8 md:gap-0 md:justify-between">
      <div className="flex flex-col items-center md:items-start gap-4">
        <Link href="/" className="flex items-center text-white">
          <Image
            src="/logo.png"
            alt="logo"
            width={36}
            height={36}
            className="w-6 h-6 md:w-9 md:h-9"
          />
          <p className="text-md font-medium tracking-wider uppercase hidden md:block">
            TrendDer
          </p>
        </Link>
        <p className="text-gray-400 text-sm">&copy; 2026 Trendder</p>
        <p className="text-gray-400 text-sm">All Rights Reserved</p>
      </div>

      <div className="flex flex-col items-center md:items-start text-gray-500 gap-4">
        <p className="text-amber-50">Links</p>
        <Link href="/">Home</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy & Policy</Link>
      </div>

      <div className="flex flex-col items-center md:items-start text-gray-500 gap-4">
        <p className="text-amber-50">Links</p>
        <Link href="/">Home</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy & Policy</Link>
      </div>

      <div className="flex flex-col items-center md:items-start text-gray-500 gap-4">
        <p className="text-amber-50">Links</p>
        <Link href="/">Home</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service</Link>
        <Link href="/">Privacy & Policy</Link>
      </div>
    </div>
  );
};

export default Footer;
