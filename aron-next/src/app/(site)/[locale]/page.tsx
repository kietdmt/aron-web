import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import SolutionTeaser from "@/components/SolutionTeaser";
import { getPage } from "@/lib/content";
import { isLocale } from "@/lib/i18n";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = await getPage("/", locale);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${locale}/`, languages: { vi: "/vi/", en: "/en/" } },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = await getPage("/", locale);
  if (!page) notFound();
  // Khối "Sơ đồ giải pháp" đặt trước khối Hành trình chuyển đổi số (ctaCollage); không có khối đó thì đặt cuối trang.
  const at = page.blocks.findIndex((b) => b.type === "ctaCollage");
  const cut = at === -1 ? page.blocks.length : at;
  return (
    <>
      <Blocks blocks={page.blocks.slice(0, cut)} locale={locale} />
      <SolutionTeaser locale={locale} />
      <Blocks blocks={page.blocks.slice(cut)} locale={locale} />
    </>
  );
}
