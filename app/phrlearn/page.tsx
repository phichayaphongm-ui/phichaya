import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { BackToTop } from "@/components/back-to-top";
import { PhrlearnContent } from "@/components/phrlearn-content";

export const metadata: Metadata = {
  title: "PHR-LEARN | แพลตฟอร์มเรียนรู้และพัฒนาบุคลากรอัจฉริยะสำหรับองค์กรไทย",
  description:
    "PHR-LEARN โปรแกรมการเรียนรู้และพัฒนาทักษะบุคลากร (LMS & L&D Platform) โดย Phichaya HR Solutions ช่วยบริหารจัดการคอร์สเรียนออนไลน์ ติดตาม Skill Gap และประเมินผลแบบเรียลไทม์ ทดลองใช้งานฟรีได้ที่ phrlearn.vercel.app",
  keywords: [
    "PHR-LEARN",
    "ระบบ LMS องค์กร",
    "แพลตฟอร์มพัฒนาบุคลากร",
    "HR Learning Platform Thailand",
    "อบรมพนักงานออนไลน์",
    "Skill Gap Analysis",
    "Phichaya HR Solutions",
    "E-Learning องค์กร",
  ],
  alternates: {
    canonical: "https://phichaya.com/phrlearn",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PHR-LEARN | Smart HR Learning & Development Platform",
    description:
      "ยกระดับการพัฒนาบุคลากรในองค์กรด้วย PHR-LEARN ระบบเรียนรู้และติดตามทักษะยุคใหม่ ทดลองเล่นได้ทันทีที่ https://phrlearn.vercel.app",
    url: "https://phichaya.com/phrlearn",
    siteName: "Phichaya HR Solutions",
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/Phrlearn/banner/banner1.jpeg",
        width: 1200,
        height: 630,
        alt: "PHR-LEARN แพลตฟอร์มการเรียนรู้และพัฒนาบุคลากร",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHR-LEARN | แพลตฟอร์มเรียนรู้และพัฒนาบุคลากรสำหรับองค์กร",
    description:
      "ทดลองใช้งาน PHR-LEARN ฟรี ระบบพัฒนาทักษะและบริหารการเรียนรู้สำหรับ HR ยุคใหม่",
    images: ["/Phrlearn/banner/banner1.jpeg"],
  },
};

const FAQS = [
  {
    question: "PHR-LEARN คืออะไร?",
    answer:
      "PHR-LEARN คือแพลตฟอร์มการเรียนรู้และพัฒนาบุคลากร (Learning Management & Skill Development System) ที่ออกแบบมาเพื่อองค์กรไทย ช่วยให้ฝ่าย HR และหัวหน้างานสามารถสร้างคอร์สออนไลน์ ติดตามผลการเรียนรู้ และพัฒนาทักษะพนักงานได้อย่างเป็นระบบ",
  },
  {
    question: "สามารถทดลองเล่นหรือใช้งาน PHR-LEARN ได้ที่ไหน?",
    answer:
      "คุณสามารถเข้าทดลองใช้งาน PHR-LEARN ได้ทันทีผ่านเว็บไซต์ https://phrlearn.vercel.app โดยไม่ต้องติดตั้งโปรแกรมเพิ่มเติม",
  },
  {
    question: "PHR-LEARN เหมาะกับองค์กรแบบใด?",
    answer:
      "เหมาะสำหรับองค์กรทุกขนาดตั้งแต่ SME ไปจนถึงองค์กรขนาดใหญ่ ฝ่าย HRD / L&D ที่ต้องการลดงานเอกสารในการจัดอบรม และผู้บริหารที่ต้องการเห็นพัฒนาการทักษะของทีมงานอย่างชัดเจน",
  },
  {
    question: "จุดเด่นของ PHR-LEARN เมื่อเทียบกับระบบ LMS ทั่วไปคืออะไร?",
    answer:
      "PHR-LEARN ออกแบบโดยผู้เชี่ยวชาญด้าน HR กว่า 15 ปีของ Phichaya HR Solutions จึงเข้าใจบริบทการทำงานจริงของ HR ไทย ทั้งการผูกทักษะกับ Competency การประเมินผล และการรายงานผลที่นำไปใช้ต่อได้ทันที",
  },
];

export default function PhrlearnPage() {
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

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PHR-LEARN",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: "https://phrlearn.vercel.app",
    description:
      "แพลตฟอร์มการเรียนรู้และพัฒนาบุคลากรสำหรับองค์กรไทย (HR Learning & Development Platform) พัฒนาโดย Phichaya HR Solutions",
    provider: {
      "@type": "Organization",
      name: "Phichaya HR Solutions",
      url: "https://phichaya.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "THB",
      description: "ทดลองใช้งานฟรีผ่านระบบออนไลน์",
    },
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
        name: "PHR-LEARN",
        item: "https://phichaya.com/phrlearn",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navigation />
      <PhrlearnContent />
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
