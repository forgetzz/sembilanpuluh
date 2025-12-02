// components/VRViewer.jsx
"use client"

import React, { useEffect, useRef, useState } from "react";

/*
  Required:
  - Letakkan model GLB di public/models/scene.glb atau ubah src ke file yang kamu pakai.
  - model-viewer web component di-load via import script (di useEffect).
  - Tailwind optional — kamu bisa gunakan style biasa jika tidak pakai Tailwind.
*/

export default function VRViewer({
  modelSrc = "/models/scene.glb",
  title = "Interactive VR Viewer",
  description = "Putar, zoom, dan jelajahi model 3D. Jika perangkat mendukung, tekan tombol AR untuk masuk ke mode AR (WebXR)."
}) {
  const mvRef = useRef(null);
  const [isARSupported, setIsARSupported] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [exposure, setExposure] = useState(1.0);
  const [selectedHotspot, setSelectedHotspot] = useState(null);

  useEffect(() => {
    // load model-viewer web component (only on client)
    const id = "model-viewer-script";
    if (!document.getElementById(id)) {
      const s = document.createElement("script");
      s.id = id;
      s.type = "module";
      s.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      document.head.appendChild(s);
      s.onload = () => {
        // try to detect AR support (if available)
        // modelViewer.hasAR() is not standardized; use feature detection via navigator.xr
        if (navigator.xr && navigator.xr.isSessionSupported) {
          navigator.xr.isSessionSupported("immersive-ar").then((sup) => setIsARSupported(!!sup)).catch(() => setIsARSupported(false));
        } else {
          // fallback: check if model-viewer exposes AR detection after load
          // still set false by default
          setIsARSupported(false);
        }
      };
    } else {
      // script already present: attempt same detection
      if (navigator.xr && navigator.xr.isSessionSupported) {
        navigator.xr.isSessionSupported("immersive-ar").then((sup) => setIsARSupported(!!sup)).catch(() => setIsARSupported(false));
      }
    }
  }, []);

  useEffect(() => {
    if (!mvRef.current) return;
    // sync properties
    mvRef.current.autoRotate = autoRotate;
    mvRef.current.exposure = exposure;
  }, [autoRotate, exposure]);

  // Screenshot (experimental): model-viewer supports toBlob() in some versions.
  const handleScreenshot = async () => {
    const mv = mvRef.current;
    if (!mv) return alert("Viewer belum siap.");
    try {
      if (typeof mv.toBlob === "function") {
        const blob = await mv.toBlob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "vr-screenshot.png";
        a.click();
        URL.revokeObjectURL(url);
      } else {
        alert("Screenshot tidak didukung di browser ini (toBlob tidak tersedia).");
      }
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil screenshot.");
    }
  };

  return (
   <div className="sketchfab-embed-wrapper p-10 bg-black">
      <iframe 
        title="The Charterhouse Great Chamber"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen
        mozAllowFullScreen="true"
        webkitAllowFullScreen="true"
        src="https://sketchfab.com/models/50e692c037784347b289d7bbcb318bed/embed"
        className="w-full h-[500px] border-0"
      />

      <p className="text-[13px] font-normal mt-2 text-[#4A4A4A]">
        <a 
          href="https://sketchfab.com/3d-models/the-charterhouse-great-chamber-50e692c037784347b289d7bbcb318bed?utm_medium=embed&utm_campaign=share-popup&utm_content=50e692c037784347b289d7bbcb318bed"
          target="_blank"
          rel="nofollow"
          className="font-bold text-[#1CAAD9]"
        >
          The Charterhouse Great Chamber
        </a>{" "}
        by{" "}
        <a 
          href="https://sketchfab.com/artfletch?utm_medium=embed&utm_campaign=share-popup&utm_content=50e692c037784347b289d7bbcb318bed"
          target="_blank"
          rel="nofollow"
          className="font-bold text-[#1CAAD9]"
        >
          artfletch
        </a>{" "}
        on{" "}
        <a 
          href="https://sketchfab.com?utm_medium=embed&utm_campaign=share-popup&utm_content=50e692c037784347b289d7bbcb318bed"
          target="_blank"
          rel="nofollow"
          className="font-bold text-[#1CAAD9]"
        >
          Sketchfab
        </a>
      </p>
    </div>
  );
}
