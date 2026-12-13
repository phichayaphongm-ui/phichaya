"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Layers } from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function PhroneBanner() {
  const { language } = useLanguage();
  const isEn = language === "en";
  return (
    <section
      className="relative overflow-hidden py-14 sm:py-20 bg-gradient-to-r from-blue-950 via-indigo-900 to-slate-900 text-white"
      aria-label="PHR-ONE Promotion Banner"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
      <div className="absolute -top-24 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md p-8 sm:p-12 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-blue-200 ring-1 ring-inset ring-blue-400/30 mb-5">
                <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
                <span>
                  {isEn
                    ? "PHR-ONE • All-in-One HR & Payroll Software"
                    : "PHR-ONE • โปรแกรม HR & Payroll ครบวงจร"}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                {isEn ? "Manage HR & Payroll " : "บริหารงานบุคคลและเงินเดือน "}
                <span className="bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent">
                  {isEn ? "All in One System" : "ครบจบในระบบเดียว"}
                </span>
              </h2>

              <p className="text-base sm:text-lg text-blue-100/90 max-w-2xl mx-auto lg:mx-0 mb-6">
                {isEn
                  ? "Eliminate payroll, tax, and social security errors with online time attendance, leave, OT, and 100% PDPA compliance for modern organizations."
                  : "ลดความผิดพลาดงานคำนวณเงินเดือน ภาษี ประกันสังคม พร้อมระบบลงเวลา ลา โอที และรองรับ PDPA สำหรับองค์กรไทยยุคใหม่"}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-blue-200 mb-8">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Automated Payroll & Tax" : "Payroll & ภาษีอัตโนมัติ"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  {isEn ? "100% PDPA Compliant" : "รองรับ PDPA 100%"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Web & Mobile Ready" : "ใช้งานได้ทั้ง Web & Mobile"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/phr-one"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-base font-bold text-indigo-700 shadow-xl transition-all hover:bg-blue-50 hover:scale-105"
                >
                  {isEn ? "Explore PHR-ONE" : "ดูรายละเอียด PHR-ONE"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-base font-semibold text-white ring-1 ring-white/25 transition-all hover:bg-white/20"
                >
                  {isEn ? "Request Free Demo" : "ขอเดโมฟรี"}
                </Link>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="relative flex-none w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px]">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-500/25 via-indigo-500/20 to-amber-400/20 blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-slate-900">
                <img
                  src="/images/phr-one-banner.jpg"
                  alt="PHR-One โปรแกรม HR ครบวงจร Zero-Paper HR"
                  className="w-full h-auto object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
