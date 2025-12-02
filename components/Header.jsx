import Image from "next/image";
import logo from "../public/logo.png";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <div className="sticky top-0 z-10 bg-blackshadow-md">
      <div className="container flex items-center justify-between py-6 bg-black">
        <div className="flex items-center gap-3">
          <Image
            src={logo}
            alt="logo"
            width={60}
            height={60}
            className="object-contain z-50"
          />
          <h1 className="text-2xl font-semibold tracking-wide text-gray-500 drop-shadow-[0_0_6px_rgba(128,128,128,1)]">
            SembilanPuluh
          </h1>
        </div>
        <Navigation />
      </div>
    </div>
  );
}
