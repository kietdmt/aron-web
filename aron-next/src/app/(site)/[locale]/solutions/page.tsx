import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionMap from "@/components/SolutionMap";
import { isLocale } from "@/lib/i18n";

/* Trang "Giải pháp": sơ đồ tương tác các phân hệ Oracle ERP mà ARON triển khai. */
const T = {
  vi: {
    eyebrow: "Giải pháp Oracle ERP",
    title: "Sơ đồ giải pháp Oracle ERP",
    lead: "Chuỗi cung ứng, sản xuất, tài chính và các kết nối đặc thù tại Việt Nam, trên một nền tảng Oracle liền mạch.",
    meta: "ARON | Sơ đồ giải pháp Oracle ERP",
    desc: "Sơ đồ tương tác các phân hệ Oracle EBS và Fusion: OM, PO, INV, QC, MRP, sản xuất, giá thành, tài chính và tích hợp hoá đơn điện tử, ngân hàng, WMS, CRM, APEX, HIS.",
  },
  en: {
    eyebrow: "Oracle ERP solutions",
    title: "Oracle ERP solution map",
    lead: "Supply chain, manufacturing, finance and Vietnam-specific integrations on one connected Oracle platform.",
    meta: "ARON | Oracle ERP solution map",
    desc: "Interactive map of Oracle EBS and Fusion modules: OM, PO, INV, QC, MRP, manufacturing, costing, finance and integrations with e-invoicing, banks, WMS, CRM, APEX and HIS.",
  },
} as const;

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = T[locale];
  return { title: t.meta, description: t.desc, alternates: { canonical: `/${locale}/solutions/`, languages: { vi: "/vi/solutions/", en: "/en/solutions/" } } };
}

export default async function SolutionsPage({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = T[locale];
  return (
    <>
      <section className="sol-hero">
        <div className="container sol-hero-grid">
          <div className="sol-hero-copy">
            <p className="sol-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="lead">{t.lead}</p>
          </div>
          <img className="sol-hero-art" src="/img/art/hero-sol-net.svg" alt="" width={520} height={440} />
        </div>
      </section>
      <section className="section sm-section">
        <div className="container">
          <SolutionMap locale={locale} />
        </div>
      </section>
    </>
  );
}
