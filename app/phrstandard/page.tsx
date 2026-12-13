import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { BackToTop } from "@/components/back-to-top";
import { PhrstandardContent } from "@/components/phrstandard-content";

export const metadata: Metadata = {
  title: "PHR-DMS | ระบบควบคุมเอกสาร ISO อัจฉริยะ (Document Control System)",
  description:
    "PHR-DMS โปรแกรมควบคุมเอกสารมาตรฐาน ISO (Document Control & QMS) จาก Phichaya HR Solutions จัดการ Master List, DAR, Version Control และ Audit Trail ออนไลน์ ลดกระดาษ 100% ทดลองใช้โปรแกรมฟรี",
  keywords: [
    "PHR-DMS",
    "ระบบควบคุมเอกสาร ISO",
    "Document Control Software Thailand",
    "โปรแกรม ISO 9001",
    "DAR Online",
    "Master List เอกสาร",
    "Zero-Paper ISO",
    "Phichaya HR Solutions",
  ],
  alternates: {
    canonical: "https://phichaya.com/phrstandard",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PHR-DMS | Zero-Paper ISO Document Control System",
    description:
      "ยกระดับงานควบคุมเอกสาร ISO ด้วย PHR-DMS จัดการ Master List, Version Control, สายอนุมัติ และ Audit Trail ในระบบเดียว ทดลองใช้โปรแกรมฟรี",
    url: "https://phichaya.com/phrstandard",
    siteName: "Phichaya HR Solutions",
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/PHRStandard/PHRSTANDARD.jpg",
        width: 1024,
        height: 1024,
        alt: "PHR-DMS ระบบควบคุมเอกสาร ISO อัจฉริยะ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHR-DMS | ระบบควบคุมเอกสาร ISO อัจฉริยะ",
    description:
      "โปรแกรมควบคุมเอกสาร ISO ออนไลน์ ครบจบทั้ง Master List, DAR, Approval Flow และ Audit Trail ทดลองใช้โปรแกรมฟรี",
    images: ["/PHRStandard/PHRSTANDARD.jpg"],
  },
};

const FAQS = [
  {
    question: "PHR-DMS คืออะไร?",
    answer:
      "PHR-DMS คือระบบควบคุมเอกสารมาตรฐาน ISO ออนไลน์ (Electronic Document Control System) ที่พัฒนาขึ้นเพื่อช่วยให้ฝ่าย DCC (Document Control Center) และองค์กรที่ทำระบบ ISO 9001, 14001, 45001 สามารถบริหารจัดการเอกสารแบบ Zero-Paper ได้อย่างมีประสิทธิภาพ",
  },
  {
    question: "PHR-DMS ช่วยงานฝ่ายควบคุมเอกสาร (DCC) อย่างไรบ้าง?",
    answer:
      "ช่วยลดงานเอกสารกระดาษ ตั้งแต่การออกเลขทะเบียนเอกสาร อัปเดต Master List อัตโนมัติ การส่งคำร้องขอแก้ไขเอกสาร (DAR) ออนไลน์ การติดตามสถานะอนุมัติ ไปจนถึงการควบคุมสิทธิ์การเข้าถึงและป้องกันการใช้เอกสารที่ยกเลิกแล้ว",
  },
  {
    question: "รองรับมาตรฐาน ISO ใดบ้าง?",
    answer:
      "รองรับการจัดโครงสร้างเอกสารตามมาตรฐานสากลทุกประเภท เช่น ISO 9001 (คุณภาพ), ISO 14001 (สิ่งแวดล้อม), ISO 45001 (อาชีวอนามัยและความปลอดภัย), ISO 27001 และมาตรฐานภายในองค์กร",
  },
  {
    question: "สามารถทดลองใช้โปรแกรม PHR-DMS ฟรีได้อย่างไร?",
    answer:
      "สามารถกดปุ่ม 'ทดลองใช้โปรแกรมฟรี' บนหน้านี้เพื่อติดต่อทีมงาน Phichaya HR Solutions นัดหมายเปิดระบบทดลองใช้งานและรับคำแนะนำจากผู้เชี่ยวชาญได้ทันที",
  },
];

export default function PhrstandardPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PHR-DMS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://phichaya.com/phrstandard",
    description:
      "ระบบควบคุมเอกสารมาตรฐาน ISO อัจฉริยะ (Document Control System) จัดการ Master List, Version Control, DAR และ Audit Trail ออนไลน์",
    provider: {
      "@type": "Organization",
      name: "Phichaya HR Solutions",
      url: "https://phichaya.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "THB",
      description: "ทดลองใช้โปรแกรมฟรีสำหรับองค์กร",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "หน้าแรก",
        item: "https://phichaya.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "PHR-DMS",
        item: "https://phichaya.com/phrstandard",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navigation />
      <PhrstandardContent />
      <SiteFooter />
      <BackToTop />

      {/* SEO / GEO / AEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </main>
  );
}
