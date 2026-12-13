"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, BedDouble, CalendarCheck2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function PhrstayBanner() {
  const { language } = useLanguage();
  const isEn = language === "en";
  return (
    <section
      className="relative overflow-hidden py-14 sm:py-20 bg-gradient-to-r from-indigo-950 via-slate-900 to-amber-950/60 text-white"
      aria-label="PHR-Stay Promotion Banner"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md p-8 sm:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-amber-200 ring-1 ring-inset ring-amber-400/30 mb-5">
                <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
                <span>
                  {isEn
                    ? "PHR-Stay • Smart Hotel & Property Management"
                    : "PHR-Stay • ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ"}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                {isEn ? "Smart Hotel & Room Ops " : "จัดการห้องพักและโรงแรม "}
                <span className="bg-gradient-to-r from-amber-300 to-orange-200 bg-clip-text text-transparent">
                  Zero-Paper Hotel
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl mx-auto lg:mx-0 mb-6">
                {isEn
                  ? "All-in-one booking, check-in/out, real-time room status, housekeeping coordination, billing, and revenue reports for hotels and resorts."
                  : "ครบจบตั้งแต่ระบบจองห้องพัก เช็คอิน-เช็คเอาท์ สถานะห้องแบบเรียลไทม์ งานแม่บ้าน ไปจนถึงออกบิลและรายงานรายได้สำหรับโรงแรม รีสอร์ท และที่พัก"}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-amber-200 mb-8">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarCheck2 className="h-4 w-4 text-emerald-400" />
                  Booking & Front Desk
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4 text-emerald-400" />
                  Real-Time Room Status
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Billing & Tax Invoice
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/phrstay"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-7 py-3.5 text-base font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-in-out group-hover:translate-x-full"
                  />
                  <span className="relative z-10">{isEn ? "Try Free Demo" : "ทดลองใช้โปรแกรมฟรี"}</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/phrstay"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-base font-semibold text-white ring-1 ring-white/25 transition-all hover:bg-white/20"
                >
                  {isEn ? "Program Details" : "ดูรายละเอียดโปรแกรม"}
                </Link>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="relative flex-none w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-500/25 via-orange-500/20 to-indigo-400/20 blur-xl" />
              <Link
                href="/phrstay"
                className="block relative rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-slate-900"
              >
                <img
                  src="/PHRStay/phr-stay-banner.jpg"
                  alt="PHR-Stay ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain transition-transform duration-500 hover:scale-[1.03]"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
