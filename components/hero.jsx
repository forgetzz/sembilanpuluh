"use client";
import React from "react";
import Image from "next/image";
import CountUp from "react-countup";

export default function Hero() {
  return (
    <section className="relative w-full h-[450px] md:h-[550px] lg:h-[600px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/image/project2.jpg"
        alt="Hero Background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* Overlay Hitam */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Text Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 max-w-7xl mx-auto">
        <h1 className="text-white text-4xl md:text-5xl font-bold max-w-xl">
          Solusi Kreatif & Modern untuk Proyek Anda
        </h1>

        <p className="text-gray-200 text-lg max-w-md mt-4">
          Kami memberikan layanan digital profesional yang siap membantu bisnis
          Anda berkembang.
        </p>

        {/* COUNTUP SECTION */}
 
      </div>
    </section>
  );
}
