"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  BedDouble,
  CalendarCheck2,
  Receipt,
  ClipboardList,
  HelpCircle,
  Rocket,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function PhrstayContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const features = [
    {
      icon: CalendarCheck2,
      title: "Booking & Front Desk",
      desc: isEn
        ? "Manage room reservations, check-in/out, and room transfers quickly in one screen."
        : "จัดการการจองห้องพัก เช็คอิน-เช็คเอาท์ และย้ายห้องได้รวดเร็วในหน้าจอเดียว",
      color: "text-amber-600 bg-amber-50 ring-amber-200",
    },
    {
      icon: BedDouble,
      title: "Real-Time Room Status",
      desc: isEn
        ? "View available, occupied, cleaning, and maintenance rooms in real time."
        : "ดูสถานะห้องว่าง ห้องมีผู้เข้าพัก ห้องรอทำความสะอาด และห้องซ่อมบำรุงแบบเรียลไทม์",
      color: "text-indigo-600 bg-indigo-50 ring-indigo-200",
    },
    {
      icon: ClipboardList,
      title: "Housekeeping & Maintenance",
      desc: isEn
        ? "Coordinate housekeeping and maintenance teams with instant room-ready updates."
        : "ประสานงานทีมแม่บ้านและช่างซ่อมบำรุง แจ้งอัปเดตสถานะห้องพร้อมขายได้ทันที",
      color: "text-emerald-600 bg-emerald-50 ring-emerald-200",
    },
    {
      icon: Receipt,
      title: "Billing, Tax & Reports",
      desc: isEn
        ? "Auto-generate receipts, tax invoices, revenue summaries, and occupancy reports."
        : "ออกใบเสร็จ ใบกำกับภาษี สรุปรายรับ-รายจ่าย และรายงานอัตราการเข้าพักอัตโนมัติ",
      color: "text-blue-600 bg-blue-50 ring-blue-200",
    },
  ];

  const faqs = [
    {
      question: isEn ? "What is PHR-Stay?" : "PHR-Stay คืออะไร?",
      answer: isEn
        ? "PHR-Stay is a Smart Hotel & Property Management System (PMS) that helps hotel owners and staff manage bookings, check-in/out, room status, housekeeping, and billing in one unified platform."
        : "PHR-Stay คือระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ (Property Management System) ที่ช่วยให้เจ้าของกิจการและทีมงานโรงแรมสามารถจัดการการจอง เช็คอิน-เช็คเอาท์ สถานะห้องพัก งานแม่บ้าน และบัญชีบิลได้ในระบบเดียว",
    },
    {
      question: isEn
        ? "What types of properties is PHR-Stay built for?"
        : "PHR-Stay เหมาะกับธุรกิจประเภทใดบ้าง?",
      answer: isEn
        ? "Ideal for hotels, resorts, boutique hotels, hostels, serviced apartments, and daily/monthly rental properties."
        : "เหมาะสำหรับโรงแรม รีสอร์ท บูทีคโฮเทล โฮสเทล เซอร์วิสอพาร์ตเมนต์ และห้องพักรายวัน/รายเดือน ที่ต้องการลดงานเอกสารและเพิ่มความแม่นยำในการบริหารห้องพัก",
    },
    {
      question: isEn
        ? "Can I view room status and revenue in real time?"
        : "สามารถดูสถานะห้องพักและยอดขายแบบเรียลไทม์ได้หรือไม่?",
      answer: isEn
        ? "Yes. Managers and front-desk staff can view the live Room Rack, occupancy status, and revenue summaries from anywhere via the web."
        : "ได้ครับ ผู้บริหารและพนักงานต้อนรับสามารถดูผังห้องพัก (Room Rack) สถานะการเข้าพัก และสรุปยอดรายได้แบบเรียลไทม์ผ่านหน้าเว็บได้ทุกที่ทุกเวลา",
    },
    {
      question: isEn
        ? "How can I try PHR-Stay for free?"
        : "สามารถทดลองใช้โปรแกรม PHR-Stay ฟรีได้อย่างไร?",
      answer: isEn
        ? "Click 'Try Free Demo' on this page to contact Phichaya HR Solutions and schedule a free trial."
        : "สามารถกดปุ่ม 'ทดลองใช้โปรแกรมฟรี' บนหน้านี้เพื่อติดต่อทีมงาน Phichaya HR Solutions นัดหมายเปิดระบบทดลองใช้งานและรับคำแนะนำการใช้งานได้ทันที",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/70 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-amber-200 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Back to Phichaya HR Solutions" : "กลับหน้าหลัก Phichaya HR Solutions"}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-1.5 text-sm font-medium text-amber-200 ring-1 ring-inset ring-amber-400/30 mb-6">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>Smart Hotel & Property Management</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight mb-6">
                {isEn ? "Manage Hotels & Rooms Effortlessly with " : "บริหารโรงแรมและห้องพักอย่างมืออาชีพด้วย "}
                <span className="bg-gradient-to-r from-amber-300 via-orange-200 to-white bg-clip-text text-transparent">
                  PHR-Stay
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-200/90 leading-relaxed mb-8 max-w-2xl">
                {isEn
                  ? "An all-in-one hospitality platform that simplifies bookings, check-in/out, room status, and billing—reducing errors and delighting guests."
                  : "ระบบจัดการห้องพักครบวงจรที่ช่วยให้การจอง เช็คอิน-เช็คเอาท์ คุมสถานะห้อง และออกบิลเป็นเรื่องง่าย ลดความผิดพลาดและเพิ่มความประทับใจให้ผู้เข้าพัก"}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 px-8 py-4 text-base font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-in-out group-hover:translate-x-full animate-pulse"
                  />
                  <Rocket className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">
                    {isEn ? "Try Free Demo" : "ทดลองใช้โปรแกรมฟรี"}
                  </span>
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-7 py-4 text-base font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  {isEn ? "Explore Features" : "ดูความสามารถทั้งหมด"}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-amber-200">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Daily & Monthly Rentals" : "รองรับรายวันและรายเดือน"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Real-Time Room Rack" : "ดูผังห้องแบบเรียลไทม์"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Complete Billing & Reports" : "ออกบิลและรายงานครบถ้วน"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900">
                <img
                  src="/PHRStay/PHR-Stay Smart Hotel Management.jpg"
                  alt="PHR-Stay Smart Hotel Management"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {isEn ? "PHR-Stay Experience Overview" : "ภาพรวมประสบการณ์การใช้งาน PHR-Stay"}
            </h2>
            <p className="mt-3 text-slate-600">
              {isEn
                ? "Delight guests and streamline hotel operations at every step."
                : "สร้างความประทับใจให้ผู้เข้าพักและลดภาระงานทีมงานโรงแรมในทุกขั้นตอน"}
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <img
              src="/PHRStay/Joyful.jpg"
              alt="PHR-Stay Joyful Experience"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="features" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-amber-600">
              Key Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {isEn ? "Core Features of PHR-Stay" : "ฟีเจอร์หลักของระบบ PHR-Stay"}
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              {isEn
                ? "Built to help hotel owners and front-desk teams work faster and more accurately."
                : "ออกแบบมาเพื่อช่วยให้เจ้าของกิจการโรงแรมและพนักงานต้อนรับทำงานได้คล่องตัวและแม่นยำยิ่งขึ้น"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-all bg-white"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 mb-5 ${feature.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {feature.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 bg-amber-50/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                {isEn
                  ? "Automate Your Hotel & Room Operations"
                  : "เปลี่ยนการจัดการห้องพักให้เป็นระบบอัตโนมัติ"}
              </h2>
              <div className="space-y-4">
                {(isEn
                  ? [
                      "Eliminate double-booking errors from manual logs",
                      "Check room availability and housekeeping status instantly",
                      "Generate accurate revenue, expense, and tax reports",
                      "Easy to learn so new staff can get started fast",
                    ]
                  : [
                      "ลดความผิดพลาดจากการจดบันทึกการจองซ้ำซ้อน",
                      "เช็กสถานะห้องว่างและห้องรอทำความสะอาดได้ทันที",
                      "สรุปรายรับ-รายจ่าย และภาษีได้อย่างถูกต้องแม่นยำ",
                      "ใช้งานง่าย พนักงานใหม่เรียนรู้และใช้งานได้รวดเร็ว",
                    ]
                ).map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <ShieldCheck className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-base">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl border border-amber-100">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-7 w-7 text-amber-600" />
                <h3 className="text-xl font-bold text-slate-900">
                  {isEn ? "Ready for Your Free Trial" : "พร้อมให้คุณทดลองใช้โปรแกรมฟรี"}
                </h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {isEn
                  ? "Contact Phichaya HR Solutions to activate your PHR-Stay trial and get tailored advice for your hotel or property."
                  : "ติดต่อทีมงาน Phichaya HR Solutions เพื่อขอเปิดระบบทดลองใช้งาน PHR-Stay และรับคำแนะนำการปรับใช้ให้เหมาะกับโรงแรมหรือที่พักของคุณ"}
              </p>
              <Link
                href="/#contact"
                className="group relative w-full inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-4 text-base font-bold text-white shadow-xl shadow-amber-500/30 ring-1 ring-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-in-out group-hover:translate-x-full animate-pulse"
                />
                <Rocket className="relative z-10 h-5 w-5" />
                <span className="relative z-10">
                  {isEn ? "Try Free Demo" : "ทดลองใช้โปรแกรมฟรี"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AEO: FAQ Section */}
      <section className="py-20 bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-700 mb-3">
              <HelpCircle className="h-4 w-4 text-amber-600" />
              {isEn ? "Frequently Asked Questions (FAQ)" : "คำถามที่พบบ่อย (FAQ)"}
            </div>
            <h2 id="faq-heading" className="text-3xl font-bold text-slate-900">
              {isEn ? "More About PHR-Stay" : "ข้อมูลเพิ่มเติมเกี่ยวกับ PHR-Stay"}
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
