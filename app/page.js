"use client"
import AboutComponent from "@/components/AboutComponent";
import CatalogSwiperSection from "@/components/CatalogSwiperCection";
import CatalogueSection from "@/components/CatalogueSection";
import CompanySection from "@/components/CompanySection";
import ContactSection from "@/components/ContactSection";
import Countup from "@/components/Countup";

import Hero from "@/components/hero";
import Tentang from "@/components/Tentang";


import dynamic from "next/dynamic";

const VRViewer = dynamic(() => import("@/components/Vr"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
     
      <Hero />
      <Countup/>
      {/* <Tentang/> */}
      {/* <HeroSection /> */}
      <VRViewer />
      {/* <CompanySection /> */}
      <AboutComponent />
      <CatalogueSection />
      <CatalogSwiperSection />
      <ContactSection />
    </>
  );
}
