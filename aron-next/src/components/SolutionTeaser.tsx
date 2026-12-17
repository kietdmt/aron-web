import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { ARROWS, FLOWS, MODS } from "@/lib/solutionMapData";
import "@/styles/solution-teaser.css";

/* Khối giới thiệu trên trang chủ: bản thu nhỏ của sơ đồ giải pháp, dẫn sang trang /solutions/. */
const W = 1160;
const H = 400; // chỉ phần 12 phân hệ lõi (dải tích hợp hiển thị dạng thẻ bên dưới)
const CORE = MODS.filter((m) => m.group !== "int");
const INTEG = MODS.filter((m) => m.group === "int");
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const TX = {
  vi: {
    eyebrow: "Sơ đồ giải pháp",
    title: "Toàn cảnh Oracle ERP mà ARON triển khai",
    text: "12 phân hệ lõi cho chuỗi cung ứng, sản xuất và tài chính, cùng 7 kết nối đặc thù tại Việt Nam. Xem dữ liệu chạy qua từng quy trình trên sơ đồ tương tác.",
    cta: "Xem sơ đồ tương tác",
    integ: "Tích hợp",
  },
  en: {
    eyebrow: "Solution map",
    title: "The Oracle ERP landscape ARON delivers",
    text: "12 core modules across supply chain, manufacturing and finance, plus 7 Vietnam-specific integrations. Follow the data through each process on the interactive map.",
    cta: "Explore the interactive map",
    integ: "Integrations",
  },
} as const;

export default function SolutionTeaser({ locale }: { locale: Locale }) {
  const tx = TX[locale];
  const href = `/${locale}/solutions/`;
  return (
    <section className="section alt st">
      <div className="container st-grid">
        <div className="st-copy">
          <p className="st-eyebrow">{tx.eyebrow}</p>
          <h2 className="section-title">{tx.title}</h2>
          <p className="st-text">{tx.text}</p>
          <ul className="st-flows">
            {FLOWS.slice(0, 4).map((f) => <li key={f.id}>{f.name[locale]}</li>)}
          </ul>
          <Link className="btn" href={href}>{tx.cta} →</Link>
        </div>

        <Link href={href} className="st-map" aria-label={tx.cta}>
          <div className="st-board" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg className="st-arrows" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              {ARROWS.map((a, i) => (
                <path key={a.id} d={a.d} style={{ animationDelay: `${(i % 5) * 0.35}s` }} />
              ))}
            </svg>
            {CORE.map((m, i) => (
              <span key={m.id} className="st-node" style={{ left: pct(m.x, W), top: pct(m.y, H), width: pct(m.w, W), height: pct(m.h, H), ["--c" as string]: m.color, animationDelay: `${i * 60}ms` }}>
                <i aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: m.icon }} />
                </i>
                <b>{m.code}</b>
              </span>
            ))}
          </div>
          <div className="st-integ">
            <span className="st-integ-lbl">{tx.integ}</span>
            {INTEG.map((m) => (
              <span key={m.id} className="st-chip" style={{ ["--c" as string]: m.color }}>{m.title[locale]}</span>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
}
