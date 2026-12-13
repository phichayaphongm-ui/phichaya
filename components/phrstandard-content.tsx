"use client";

import Link from "next/link";
import {
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  GitBranch,
  History,
  FolderKanban,
  HelpCircle,
  Rocket,
  ClipboardCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function PhrstandardContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const features = [
    {
      icon: FolderKanban,
      title: "Master List & Document Tree",
      desc: isEn
        ? "Organize and search ISO documents (QM, QP, WI, FM) systematically in one place."
        : "จัดเก็บและค้นหาเอกสารตามหมวดหมู่มาตรฐาน ISO (QM, QP, WI, FM) ได้อย่างเป็นระบบ",
      color: "text-cyan-600 bg-cyan-50 ring-cyan-200",
    },
    {
      icon: GitBranch,
      title: isEn ? "Automated Version Control" : "Version Control อัตโนมัติ",
      desc: isEn
        ? "Prevent obsolete document usage with automatic alerts and full revision history."
        : "ป้องกันการใช้เอกสารฉบับเก่า (Obsolete) พร้อมแจ้งเตือนและจัดเก็บประวัติทุก Revision",
      color: "text-blue-600 bg-blue-50 ring-blue-200",
    },
    {
      icon: FileCheck2,
      title: "DAR & Approval Workflow",
      desc: isEn
        ? "Submit Document Action Requests (DAR) and approve online anytime, eliminating paper."
        : "ยื่นคำร้องขอจัดทำ/แก้ไขเอกสาร (DAR) และอนุมัติออนไลน์ได้ทุกที่ ลดเวลารอเซ็นกระดาษ",
      color: "text-teal-600 bg-teal-50 ring-teal-200",
    },
    {
      icon: History,
      title: "Audit Trail & Access Control",
      desc: isEn
        ? "Log every view, download, and edit with role-based permissions ready for ISO audits."
        : "บันทึกทุกการเข้าถึง ดาวน์โหลด และแก้ไข พร้อมกำหนดสิทธิ์รายบุคคลรองรับการตรวจ Audit",
      color: "text-indigo-600 bg-indigo-50 ring-indigo-200",
    },
  ];

  const faqs = [
    {
      question: isEn ? "What is PHR-DMS?" : "PHR-DMS คืออะไร?",
      answer: isEn
        ? "PHR-DMS is an online Electronic Document Control System built for DCC teams and organizations implementing ISO 9001, 14001, and 45001 to achieve 100% Zero-Paper compliance."
        : "PHR-DMS คือระบบควบคุมเอกสารมาตรฐาน ISO ออนไลน์ (Electronic Document Control System) ที่พัฒนาขึ้นเพื่อช่วยให้ฝ่าย DCC (Document Control Center) และองค์กรที่ทำระบบ ISO 9001, 14001, 45001 สามารถบริหารจัดการเอกสารแบบ Zero-Paper ได้อย่างมีประสิทธิภาพ",
    },
    {
      question: isEn
        ? "How does PHR-DMS help Document Control (DCC) teams?"
        : "PHR-DMS ช่วยงานฝ่ายควบคุมเอกสาร (DCC) อย่างไรบ้าง?",
      answer: isEn
        ? "It automates document numbering, Master List updates, online DAR requests, approval tracking, and access control—preventing outdated documents from being used."
        : "ช่วยลดงานเอกสารกระดาษ ตั้งแต่การออกเลขทะเบียนเอกสาร อัปเดต Master List อัตโนมัติ การส่งคำร้องขอแก้ไขเอกสาร (DAR) ออนไลน์ การติดตามสถานะอนุมัติ ไปจนถึงการควบคุมสิทธิ์การเข้าถึงและป้องกันการใช้เอกสารที่ยกเลิกแล้ว",
    },
    {
      question: isEn ? "Which ISO standards are supported?" : "รองรับมาตรฐาน ISO ใดบ้าง?",
      answer: isEn
        ? "Supports all international standards including ISO 9001 (Quality), ISO 14001 (Environment), ISO 45001 (OH&S), ISO 27001, and internal company standards."
        : "รองรับการจัดโครงสร้างเอกสารตามมาตรฐานสากลทุกประเภท เช่น ISO 9001 (คุณภาพ), ISO 14001 (สิ่งแวดล้อม), ISO 45001 (อาชีวอนามัยและความปลอดภัย), ISO 27001 และมาตรฐานภายในองค์กร",
    },
    {
      question: isEn
        ? "How can I try PHR-DMS for free?"
        : "สามารถทดลองใช้โปรแกรม PHR-DMS ฟรีได้อย่างไร?",
      answer: isEn
        ? "Click 'Try Free Demo' on this page to contact Phichaya HR Solutions and schedule a free trial with our specialists."
        : "สามารถกดปุ่ม 'ทดลองใช้โปรแกรมฟรี' บนหน้านี้เพื่อติดต่อทีมงาน Phichaya HR Solutions นัดหมายเปิดระบบทดลองใช้งานและรับคำแนะนำจากผู้เชี่ยวชาญได้ทันที",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Back to Phichaya HR Solutions" : "กลับหน้าหลัก Phichaya HR Solutions"}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-4 py-1.5 text-sm font-medium text-cyan-200 ring-1 ring-inset ring-cyan-400/30 mb-6">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>Zero-Paper ISO Document Control</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight mb-6">
                {isEn ? "Professional ISO Document Control with " : "ควบคุมเอกสาร ISO อย่างมืออาชีพด้วย "}
                <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-white bg-clip-text text-transparent">
                  PHR-DMS
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-200/90 leading-relaxed mb-8 max-w-2xl">
                {isEn
                  ? "Digitize your ISO document control 100%—from online DAR approvals and Master List version control to complete Audit Trails."
                  : "เปลี่ยนงานเอกสาร ISO ที่ซับซ้อนให้เป็นระบบดิจิทัล 100% ตั้งแต่การขออนุมัติ (DAR) ควบคุมเวอร์ชัน Master List ไปจนถึงการตรวจสอบย้อนหลัง (Audit Trail)"}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-8 py-4 text-base font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all hover:scale-105"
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

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-cyan-200">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "ISO 9001 / 14001 / 45001 Ready" : "รองรับ ISO 9001 / 14001 / 45001"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "100% Paperless" : "ลดการใช้กระดาษ 100%"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Audit-Ready Anytime" : "พร้อมรับการตรวจ Audit ทุกเวลา"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900">
                <img
                  src="/PHRStandard/PHRSTANDARD.jpg"
                  alt="PHR-DMS Smart ISO Document Control"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {isEn ? "PHR-DMS Interface Overview" : "ภาพรวมหน้าจอการใช้งาน PHR-DMS"}
            </h2>
            <p className="mt-3 text-slate-600">
              {isEn
                ? "Intuitive design covering Document Registry, DAR requests, and online approval workflows."
                : "ออกแบบให้ใช้งานง่าย ครบครันทั้งการจัดการทะเบียนเอกสาร คำร้องขอแก้ไข (DAR) และสายอนุมัติออนไลน์"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { src: "/PHRStandard/1.jpg", alt: "PHR-DMS Screen 1" },
              { src: "/PHRStandard/2.jpg", alt: "PHR-DMS Screen 2" },
              { src: "/PHRStandard/3.jpg", alt: "PHR-DMS Screen 3" },
            ].map((item) => (
              <div
                key={item.src}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="features" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-semibold uppercase tracking-wider text-cyan-600">
              Key Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {isEn ? "Core Features of PHR-DMS" : "ฟีเจอร์หลักของระบบ PHR-DMS"}
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              {isEn
                ? "Built to reduce DCC workload and ensure every department accesses the latest approved documents."
                : "ออกแบบมาเพื่อลดภาระงานของทีม DCC และช่วยให้ทุกแผนกเข้าถึงเอกสารฉบับล่าสุดได้อย่างถูกต้อง"}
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
      <section className="py-20 bg-cyan-50/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                {isEn
                  ? "Keep Your Quality System Audit-Ready 24/7"
                  : "ยกระดับระบบคุณภาพองค์กรให้พร้อม Audit ตลอดเวลา"}
              </h2>
              <div className="space-y-4">
                {(isEn
                  ? [
                      "Eliminate lost documents and outdated form usage",
                      "Track DAR approval status in real time",
                      "Save hours of preparation before ISO audits",
                      "Control view, print, and download permissions securely",
                    ]
                  : [
                      "หมดปัญหาเอกสารสูญหาย หรือพนักงานใช้แบบฟอร์มเวอร์ชันเก่า",
                      "ติดตามสถานะการขออนุมัติเอกสาร (DAR) ได้แบบเรียลไทม์",
                      "ประหยัดเวลาจัดเตรียมเอกสารก่อนวันตรวจประเมิน ISO",
                      "ควบคุมสิทธิ์การดู พิมพ์ และดาวน์โหลดเอกสารได้อย่างปลอดภัย",
                    ]
                ).map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <ShieldCheck className="h-6 w-6 text-cyan-600 shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-base">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl border border-cyan-100">
              <div className="flex items-center gap-3 mb-4">
                <ClipboardCheck className="h-7 w-7 text-cyan-600" />
                <h3 className="text-xl font-bold text-slate-900">
                  {isEn ? "Ready for Your Free Trial" : "พร้อมให้คุณทดลองใช้โปรแกรมฟรี"}
                </h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {isEn
                  ? "Contact Phichaya HR Solutions to activate your PHR-DMS trial and get tailored ISO document control advice."
                  : "ติดต่อทีมงาน Phichaya HR Solutions เพื่อขอเปิดระบบทดลองใช้งาน PHR-DMS และรับคำแนะนำการวางระบบควบคุมเอกสารให้เหมาะกับองค์กรของคุณ"}
              </p>
              <Link
                href="/#contact"
                className="group relative w-full inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 px-6 py-4 text-base font-bold text-white shadow-xl shadow-cyan-500/30 ring-1 ring-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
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
              <HelpCircle className="h-4 w-4 text-cyan-600" />
              {isEn ? "Frequently Asked Questions (FAQ)" : "คำถามที่พบบ่อย (FAQ)"}
            </div>
            <h2 id="faq-heading" className="text-3xl font-bold text-slate-900">
              {isEn ? "More About PHR-DMS" : "ข้อมูลเพิ่มเติมเกี่ยวกับ PHR-DMS"}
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
