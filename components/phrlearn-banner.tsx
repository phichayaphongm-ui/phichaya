"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

const BANNER_IMAGES = [
  {
    src: "/Phrlearn/banner/banner1.jpeg",
    alt: "PHR-LEARN แพลตฟอร์มการเรียนรู้และพัฒนาบุคลากรยุคใหม่",
  },
  {
    src: "/Phrlearn/banner/banner2.jpg",
    alt: "PHR-LEARN Smart HR Learning & Development Platform",
  },
  {
    src: "/Phrlearn/banner/banner3.jpg",
    alt: "ทดลองใช้งาน PHR-LEARN เพื่อยกระดับทักษะองค์กร",
  },
];

export function PhrlearnBanner() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + BANNER_IMAGES.length) % BANNER_IMAGES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % BANNER_IMAGES.length);
  };

  return (
    <section
      className="relative overflow-hidden py-12 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900"
      aria-label="PHR-LEARN Promotion Banner"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative group rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-slate-900"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Clickable Banner Link */}
          <Link href="/phrlearn" className="block relative w-full overflow-hidden bg-slate-950">
            {BANNER_IMAGES.map((img, idx) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className={`w-full h-auto object-contain transition-opacity duration-700 ease-in-out ${
                  idx === currentIndex
                    ? "relative opacity-100"
                    : "absolute inset-0 h-full opacity-0 pointer-events-none"
                }`}
              />
            ))}

            {/* Clean Footer Bar below image (no overlap on any screen size) */}
            <div className="bg-slate-900/95 border-t border-white/10 px-5 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>
                    {isEn
                      ? "PHR-LEARN • Smart Corporate Learning Platform"
                      : "PHR-LEARN • แพลตฟอร์มเรียนรู้สำหรับองค์กร"}
                  </span>
                </div>
                <p className="text-white font-bold text-base sm:text-xl">
                  {isEn
                    ? "Elevate Workforce Development with PHR-LEARN"
                    : "ยกระดับการพัฒนาบุคลากรด้วย PHR-LEARN"}
                </p>
                <p className="text-slate-300 text-xs sm:text-sm">
                  {isEn
                    ? "Click to explore features and try it for free"
                    : "คลิกเพื่อดูรายละเอียดเพิ่มเติมและทดลองใช้งานฟรี"}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-white to-indigo-50 px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-lg transition-transform group-hover:scale-105">
                {isEn ? "Learn More" : "ดูรายละเอียด"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="ภาพก่อนหน้า"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 hover:bg-black/70 text-white p-2 backdrop-blur-sm transition-opacity opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="ภาพถัดไป"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/40 hover:bg-black/70 text-white p-2 backdrop-blur-sm transition-opacity opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:flex items-center gap-2">
            {BANNER_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`ไปยังภาพที่ ${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
