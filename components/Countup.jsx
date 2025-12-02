"use client";
import React from "react";
import CountUp from "react-countup";

export default function Countup() {
  const stats = [
    { label: "Tahun Pengalaman", value: 15, suffix: "+" },
    { label: "Proyek Terbaru", value: 100, suffix: "+" },
    { label: "Proyek Terselesaikan", value: 1500, suffix: "+" },
    { label: "Kota Terjangkau", value: 10, suffix: "+" },
  ];

  return (
    <div className="w-full bg-black py-16">
      <div className="max-w-6xl mx-auto px-6  bg-gray-500/30 p-6 ">
        
        {/* <h2 className="text-white text-3xl md:text-4xl font-bold text-center mb-12">
          Statistik Perusahaan Kami
        </h2> */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 flex flex-col items-center"
            >
              <span className="text-white text-4xl font-extrabold">
                <CountUp end={item.value} duration={2} />{item.suffix}
              </span>
              <p className="text-gray-300 mt-2 text-sm">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
