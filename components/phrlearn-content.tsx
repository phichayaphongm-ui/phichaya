"use client";

import Link from "next/link";
import {
  Sparkles,
  ExternalLink,
  BookOpen,
  BarChart3,
  Users,
  Award,
  CheckCircle2,
  ArrowLeft,
  BrainCircuit,
  HelpCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n-context";

export function PhrlearnContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const features = [
    {
      icon: BookOpen,
      title: "Interactive Micro-Learning",
      desc: isEn
        ? "Short, focused lessons accessible anytime, anywhere across web and mobile devices."
        : "บทเรียนสั้น กระชับ เข้าใจง่าย รองรับการเรียนรู้ทุกที่ทุกเวลาผ่านเว็บและมือถือ",
      color: "text-indigo-600 bg-indigo-50 ring-indigo-200",
    },
    {
      icon: BrainCircuit,
      title: "Competency & Skill Gap",
      desc: isEn
        ? "Analyze individual skill gaps and recommend personalized learning paths automatically."
        : "วิเคราะห์ช่องว่างทักษะของพนักงานรายบุคคล พร้อมแนะนำเส้นทางการเรียนรู้ที่เหมาะสม",
      color: "text-purple-600 bg-purple-50 ring-purple-200",
    },
    {
      icon: BarChart3,
      title: "Real-Time L&D Analytics",
      desc: isEn
        ? "Live dashboards tracking learning progress, quiz scores, and training hours for HR."
        : "แดชบอร์ดสรุปผลความก้าวหน้า คะแนนสอบ และชั่วโมงการเรียนรู้แบบเรียลไทม์สำหรับ HR",
      color: "text-blue-600 bg-blue-50 ring-blue-200",
    },
    {
      icon: Award,
      title: "Certification & Tracking",
      desc: isEn
        ? "Auto-issue completion certificates and sync training records with HR systems."
        : "ออกใบรับรองอัตโนมัติเมื่อเรียนจบหลักสูตร พร้อมเก็บประวัติการอบรมเชื่อมโยงงาน HR",
      color: "text-emerald-600 bg-emerald-50 ring-emerald-200",
    },
  ];

  const faqs = [
    {
      question: isEn ? "What is PHR-LEARN?" : "PHR-LEARN คืออะไร?",
      answer: isEn
        ? "PHR-LEARN is a corporate Learning Management & Skill Development platform designed for modern organizations, enabling HR and managers to create online courses, track progress, and develop employee skills systematically."
        : "PHR-LEARN คือแพลตฟอร์มการเรียนรู้และพัฒนาบุคลากร (Learning Management & Skill Development System) ที่ออกแบบมาเพื่อองค์กรไทย ช่วยให้ฝ่าย HR และหัวหน้างานสามารถสร้างคอร์สออนไลน์ ติดตามผลการเรียนรู้ และพัฒนาทักษะพนักงานได้อย่างเป็นระบบ",
    },
    {
      question: isEn
        ? "Where can I try PHR-LEARN?"
        : "สามารถทดลองเล่นหรือใช้งาน PHR-LEARN ได้ที่ไหน?",
      answer: isEn
        ? "You can try PHR-LEARN immediately at https://phrlearn.vercel.app with no installation required."
        : "คุณสามารถเข้าทดลองใช้งาน PHR-LEARN ได้ทันทีผ่านเว็บไซต์ https://phrlearn.vercel.app โดยไม่ต้องติดตั้งโปรแกรมเพิ่มเติม",
    },
    {
      question: isEn
        ? "Who is PHR-LEARN built for?"
        : "PHR-LEARN เหมาะกับองค์กรแบบใด?",
      answer: isEn
        ? "Ideal for SMEs and enterprises, HRD/L&D teams looking to eliminate manual training paperwork, and executives who want clear visibility into team skill growth."
        : "เหมาะสำหรับองค์กรทุกขนาดตั้งแต่ SME ไปจนถึงองค์กรขนาดใหญ่ ฝ่าย HRD / L&D ที่ต้องการลดงานเอกสารในการจัดอบรม และผู้บริหารที่ต้องการเห็นพัฒนาการทักษะของทีมงานอย่างชัดเจน",
    },
    {
      question: isEn
        ? "What makes PHR-LEARN different from generic LMS?"
        : "จุดเด่นของ PHR-LEARN เมื่อเทียบกับระบบ LMS ทั่วไปคืออะไร?",
      answer: isEn
        ? "Built by Phichaya HR Solutions with over 15 years of HR consulting experience, connecting learning directly to Competency frameworks and actionable HR analytics."
        : "PHR-LEARN ออกแบบโดยผู้เชี่ยวชาญด้าน HR กว่า 15 ปีของ Phichaya HR Solutions จึงเข้าใจบริบทการทำงานจริงของ HR ไทย ทั้งการผูกทักษะกับ Competency การประเมินผล และการรายงานผลที่นำไปใช้ต่อได้ทันที",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 text-white">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-indigo-200 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Back to Phichaya HR Solutions" : "กลับหน้าหลัก Phichaya HR Solutions"}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-1.5 text-sm font-medium text-indigo-200 ring-1 ring-inset ring-indigo-400/30 mb-6">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>Smart HR Learning & Development Platform</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight mb-6">
                {isEn ? "Develop Top Talent with " : "ปั้นคนเก่งให้องค์กรด้วย "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-indigo-200 bg-clip-text text-transparent">
                  PHR-LEARN
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-indigo-100/90 leading-relaxed mb-8 max-w-2xl">
                {isEn
                  ? "A modern corporate learning and skill development platform that helps HR plan training, track skill gaps, and measure real outcomes in one place."
                  : "โปรแกรมบริหารการเรียนรู้และพัฒนาทักษะบุคลากรยุคใหม่ ที่ช่วยให้ HR วางแผนอบรม ติดตาม Skill Gap และวัดผลลัพธ์ได้จริงในที่เดียว"}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://phrlearn.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-base font-bold text-slate-950 shadow-xl shadow-orange-500/25 transition-all hover:scale-105 hover:brightness-110"
                >
                  <Rocket className="h-5 w-5" />
                  {isEn ? "Try PHR-LEARN Free" : "ทดลองเล่น PHR-LEARN ฟรี"}
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-7 py-4 text-base font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  {isEn ? "Explore Features" : "ดูความสามารถทั้งหมด"}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-indigo-200">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Instant Web Access" : "ใช้งานผ่านเว็บได้ทันที"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Built for Modern Organizations" : "ออกแบบเพื่อองค์กรไทย"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {isEn ? "Competency Tracking" : "รองรับการวัดผล Competency"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900">
                <img
                  src="/Phrlearn/banner/banner1.jpeg"
                  alt="PHR-LEARN Platform Preview"
                  className="w-full h-auto object-cover"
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
              {isEn ? "PHR-LEARN Experience Overview" : "ภาพรวมประสบการณ์การใช้งาน PHR-LEARN"}
            </h2>
            <p className="mt-3 text-slate-600">
              {isEn
                ? "Designed for intuitive use by both learners (employees) and administrators (HR / L&D)."
                : "ออกแบบให้ใช้งานง่าย ทั้งฝั่งผู้เรียน (พนักงาน) และผู้ดูแลระบบ (HR / L&D)"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { src: "/Phrlearn/banner/banner1.jpeg", alt: "PHR-LEARN Showcase 1" },
              { src: "/Phrlearn/banner/banner2.jpg", alt: "PHR-LEARN Showcase 2" },
              { src: "/Phrlearn/banner/banner3.jpg", alt: "PHR-LEARN Showcase 3" },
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
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Key Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {isEn ? "Key Features of PHR-LEARN" : "ฟีเจอร์เด่นของโปรแกรม PHR-LEARN"}
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              {isEn
                ? "Everything you need to develop talent, reduce paperwork, and boost learning engagement."
                : "ครบเครื่องเรื่องการพัฒนาบุคลากร ลดภาระงานเอกสาร และเพิ่มประสิทธิภาพการเรียนรู้ในองค์กร"}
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

      {/* Who is it for */}
      <section className="py-20 bg-indigo-50/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                {isEn
                  ? "Why Modern Organizations Choose PHR-LEARN"
                  : "ทำไมองค์กรยุคใหม่จึงเลือกใช้ PHR-LEARN?"}
              </h2>
              <div className="space-y-4">
                {(isEn
                  ? [
                      "Eliminate manual training paperwork and attendance sheets",
                      "Employees can learn and review lessons 24/7",
                      "Executives get clear visibility into team skills and gaps",
                      "Backed by 15+ years of HR expertise from Phichaya HR Solutions",
                    ]
                  : [
                      "ลดเวลาการจัดเตรียมเอกสารและเช็กชื่ออบรมแบบเดิม",
                      "พนักงานเรียนรู้ทบทวนซ้ำได้ตลอด 24 ชั่วโมง",
                      "ผู้บริหารเห็นภาพรวมทักษะและจุดที่ต้องพัฒนาของทีมงาน",
                      "เชื่อมโยงแนวคิด HR ยุคใหม่จากทีมที่ปรึกษา Phichaya HR Solutions",
                    ]
                ).map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <ShieldCheck className="h-6 w-6 text-indigo-600 shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-base">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl border border-indigo-100">
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-7 w-7 text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-900">
                  {isEn ? "Ready for You to Try Today" : "พร้อมให้คุณทดลองใช้งานจริงแล้ววันนี้"}
                </h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {isEn
                  ? "Experience our corporate learning platform firsthand via our live demo site—no complex setup required."
                  : "สัมผัสประสบการณ์ระบบเรียนรู้สำหรับองค์กรด้วยตัวคุณเอง ผ่านหน้าเว็บทดลองใช้งานจริง ไม่ต้องสมัครยุ่งยาก"}
              </p>
              <a
                href="https://phrlearn.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 px-6 py-4 text-base font-bold text-white shadow-xl shadow-indigo-500/30 ring-1 ring-white/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/40"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-in-out group-hover:translate-x-full animate-pulse"
                />
                <Rocket className="relative z-10 h-5 w-5" />
                <span className="relative z-10">
                  {isEn ? "Try PHR-LEARN Free" : "ทดลองใช้งาน PHR-LEARN ฟรี"}
                </span>
                <ExternalLink className="relative z-10 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AEO: FAQ Section */}
      <section className="py-20 bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-700 mb-3">
              <HelpCircle className="h-4 w-4 text-indigo-600" />
              {isEn ? "Frequently Asked Questions (FAQ)" : "คำถามที่พบบ่อย (FAQ)"}
            </div>
            <h2 id="faq-heading" className="text-3xl font-bold text-slate-900">
              {isEn ? "More About PHR-LEARN" : "ข้อมูลเพิ่มเติมเกี่ยวกับ PHR-LEARN"}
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
