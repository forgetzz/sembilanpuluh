"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TbArrowUpRight } from "react-icons/tb";
import { IoChevronDown } from "react-icons/io5";

const nav = [
  { href: "/", label: "Home" },

  {
    label: "Tentang Kami",
    children: [
      { href: "/projects/web", label: "Perusahaan" },
      { href: "/projects/branding", label: "Karir" },
      { href: "/projects/mobile", label: "Media Publikasi" },
      { href: "/projects/mobile", label: "Mitra" },
      { href: "/projects/mobile", label: "Acara" },
    ],
  },

  { href: "/about", label: "Portofolio" },

  {
    label: "Brands",
    children: [
      { href: "/gallery/photo", label: "Sembilan Puluh Interior" },
      { href: "/gallery/photo", label: "Sembilan Puluh Interior" },
      { href: "/gallery/photo", label: "Sembilan Puluh Interior" },
      { href: "/gallery/photo", label: "Sembilan Puluh Interior" },
    ],
  },

  { href: "/portfolio", label: "Proyek" },
  { href: "/artikel", label: "Artikel" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  const linkBase = "text-white hover:opacity-80 transition font-medium";

  return (
    <>
      {/* HAMBURGER */}
      <button className="block lg:hidden" onClick={() => setOpen(true)}>
        <svg className="fill-current h-6 w-6 text-white" viewBox="0 0 20 20">
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>
      </button>

      {/* MOBILE NAV PANEL */}
      <nav
        className={`lg:flex gap-x-6 transition ${
          isOpen
            ? "flex flex-col px-8 py-12 z-50 gap-y-6 fixed inset-y-0 right-0 w-64 bg-black"
            : "hidden lg:flex z-50"
        }`}
      >
        {/* Close Button (Mobile) */}
        <button
          className="lg:hidden absolute top-4 right-4 text-white text-3xl"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        {nav.map((item, index) => (
          <div key={index} className="relative group z-50s">
            {item.children ? (
              <>
                {/* MAIN */}
                <button
                  className={`${linkBase} flex items-center gap-2`}
                  onClick={() => setOpenSub(openSub === index ? null : index)}
                >
                  {item.label}
                  <IoChevronDown className="text-white text-sm" />
                </button>

                {/* DESKTOP DROPDOWN */}
                <div
                  className={`
    hidden lg:block 
    absolute left-0 top-full 
    mt-3
    transition-all duration-300
    
    ${
      openSub === index
        ? "visible opacity-100 pointer-events-auto"
        : "invisible opacity-0 pointer-events-none"
    }
  `}
                >
                  <div className="bg-black border border-gray-800 rounded-lg shadow-lg">
                    <ul className="flex flex-col p-3 w-40">
                      {item.children.map((sub, i) => (
                        <Link
                          key={i}
                          href={sub.href}
                          className="text-white py-2 px-2 rounded hover:bg-white/10"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* MOBILE DROPDOWN (SOLID) */}
                <div
                  className={`lg:hidden flex flex-col ml-4 pl-3 mt-2 border-l border-gray-700 ${
                    openSub === index ? "block" : "hidden"
                  }`}
                >
                  {item.children.map((sub, i) => (
                    <Link key={i} href={sub.href} className="text-white py-2">
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <Link
                href={item.href}
                className={`${linkBase} ${
                  pathname === item.href ? "font-bold" : ""
                }`}
              >
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      {/* CONTACT BUTTON DESKTOP */}
      <Link
        href="/contact"
        className="items-center hidden px-5 py-2 font-medium text-black bg-white border border-gray-600 rounded-full shadow lg:inline-flex hover:bg-gray-100"
      >
        Contact Us <TbArrowUpRight className="w-5 h-5 ml-2" />
      </Link>
    </>
  );
}
