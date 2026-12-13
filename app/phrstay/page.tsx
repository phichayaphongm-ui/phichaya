import type { Metadata } from "next";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { BackToTop } from "@/components/back-to-top";
import { PhrstayContent } from "@/components/phrstay-content";

export const metadata: Metadata = {
  title: "PHR-Stay | ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ (Smart Hotel PMS)",
  description:
    "PHR-Stay โปรแกรมบริหารจัดการโรงแรม รีสอร์ท และห้องพักครบวงจร จาก Phichaya HR Solutions จัดการจองห้องพัก เช็คอิน-เช็คเอาท์ สถานะห้อง งานแม่บ้าน และออกบิลใบกำกับภาษีออนไลน์ ทดลองใช้โปรแกรมฟรี",
  keywords: [
    "PHR-Stay",
    "ระบบบริหารจัดการโรงแรม",
    "โปรแกรมจัดการห้องพัก",
    "Hotel PMS Thailand",
    "Smart Hotel Management",
    "ระบบจองห้องพักออนไลน์",
    "Phichaya HR Solutions",
  ],
  alternates: {
    canonical: "https://phichaya.com/phrstay",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PHR-Stay | Smart Hotel & Property Management System",
    description:
      "ยกระดับการบริหารโรงแรม รีสอร์ท และห้องพักด้วย PHR-Stay ครบจบทั้ง Booking, Front Desk, Housekeeping และ Billing ทดลองใช้โปรแกรมฟรี",
    url: "https://phichaya.com/phrstay",
    siteName: "Phichaya HR Solutions",
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/PHRStay/PHR-Stay Smart Hotel Management.jpg",
        width: 1024,
        height: 1024,
        alt: "PHR-Stay ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHR-Stay | ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ",
    description:
      "โปรแกรมจัดการโรงแรมและห้องพักครบวงจร ใช้งานง่าย ลดงานเอกสาร ทดลองใช้โปรแกรมฟรี",
    images: ["/PHRStay/PHR-Stay Smart Hotel Management.jpg"],
  },
};

const FAQS = [
  {
    question: "PHR-Stay คืออะไร?",
    answer:
      "PHR-Stay คือระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ (Property Management System) ที่ช่วยให้เจ้าของกิจการและทีมงานโรงแรมสามารถจัดการการจอง เช็คอิน-เช็คเอาท์ สถานะห้องพัก งานแม่บ้าน และบัญชีบิลได้ในระบบเดียว",
  },
  {
    question: "PHR-Stay เหมาะกับธุรกิจประเภทใดบ้าง?",
    answer:
      "เหมาะสำหรับโรงแรม รีสอร์ท บูทีคโฮเทล โฮสเทล เซอร์วิสอพาร์ตเมนต์ และห้องพักรายวัน/รายเดือน ที่ต้องการลดงานเอกสารและเพิ่มความแม่นยำในการบริหารห้องพัก",
  },
  {
    question: "สามารถดูสถานะห้องพักและยอดขายแบบเรียลไทม์ได้หรือไม่?",
    answer:
      "ได้ครับ ผู้บริหารและพนักงานต้อนรับสามารถดูผังห้องพัก (Room Rack) สถานะการเข้าพัก และสรุปยอดรายได้แบบเรียลไทม์ผ่านหน้าเว็บได้ทุกที่ทุกเวลา",
  },
  {
    question: "สามารถทดลองใช้โปรแกรม PHR-Stay ฟรีได้อย่างไร?",
    answer:
      "สามารถกดปุ่ม 'ทดลองใช้โปรแกรมฟรี' บนหน้านี้เพื่อติดต่อทีมงาน Phichaya HR Solutions นัดหมายเปิดระบบทดลองใช้งานและรับคำแนะนำการใช้งานได้ทันที",
  },
];

export default function PhrstayPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PHR-Stay",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://phichaya.com/phrstay",
    description:
      "ระบบบริหารจัดการห้องพักและโรงแรมอัจฉริยะ (Smart Hotel PMS) จัดการ Booking, Front Desk, Housekeeping และ Billing ในระบบเดียว",
    provider: {
      "@type": "Organization",
      name: "Phichaya HR Solutions",
      url: "https://phichaya.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "THB",
      description: "ทดลองใช้โปรแกรมฟรีสำหรับธุรกิจโรงแรมและที่พัก",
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
        name: "PHR-Stay",
        item: "https://phichaya.com/phrstay",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navigation />
      <PhrstayContent />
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
