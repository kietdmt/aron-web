"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ARROWS, FLOWS, MODS, type Mod } from "@/lib/solutionMapData";
import "@/styles/solution-map.css";

const W = 1160;
const H = 648;
const BY_ID: Record<string, Mod> = Object.fromEntries(MODS.map((m) => [m.id, m]));
const CORE = MODS.filter((m) => m.group !== "int");
const INTEG = MODS.filter((m) => m.group === "int");

const TX = {
  vi: {
    hint: "Bấm vào một phân hệ để xem nó kết nối với đâu, hoặc chọn một quy trình để xem dữ liệu chạy qua từng bước.",
    flows: "Quy trình",
    groups: { scm: "Chuỗi cung ứng", mfg: "Sản xuất", fin: "Tài chính", int: "Tích hợp" },
    band: "Tích hợp & mở rộng",
    bandSub: "Kết nối Oracle với hệ thống bên ngoài, cơ quan thuế và ngân hàng",
    what: "Chức năng chính",
    aron: "ARON triển khai",
    links: "Kết nối với",
    clear: "Bỏ chọn",
    steps: "Các bước",
    introTitle: "Một nền tảng, nhiều phân hệ liền mạch",
    introText: "ARON triển khai Oracle E-Business Suite và Fusion Cloud cho chuỗi cung ứng, sản xuất và tài chính, cùng các kết nối đặc thù tại Việt Nam.",
    stats: [["12", "phân hệ lõi"], ["7", "kết nối mở rộng"], ["5", "quy trình đầu cuối"]],
    ctaTitle: "Cần lộ trình triển khai cho doanh nghiệp của bạn?",
    ctaText: "Chuyên gia ARON sẽ cùng bạn chọn phân hệ, thứ tự triển khai và các kết nối cần thiết.",
    cta: "Trao đổi với ARON",
  },
  en: {
    hint: "Click a module to see what it connects to, or choose a process to follow the data step by step.",
    flows: "Processes",
    groups: { scm: "Supply chain", mfg: "Manufacturing", fin: "Finance", int: "Integration" },
    band: "Integration & extensions",
    bandSub: "Connecting Oracle with external systems, the tax authority and banks",
    what: "What it does",
    aron: "How ARON implements it",
    links: "Connects to",
    clear: "Clear",
    steps: "Steps",
    introTitle: "One platform, seamlessly connected modules",
    introText: "ARON implements Oracle E-Business Suite and Fusion Cloud across supply chain, manufacturing and finance, plus the integrations that matter in Vietnam.",
    stats: [["12", "core modules"], ["7", "integrations"], ["5", "end-to-end processes"]],
    ctaTitle: "Need an implementation roadmap for your business?",
    ctaText: "ARON consultants will help you choose modules, sequence the rollout and plan the integrations you need.",
    cta: "Talk to ARON",
  },
} as const;

function Tile({ m, locale, state, onPick, onHover, style }: {
  m: Mod; locale: Locale; state: "on" | "sel" | "dim" | "idle"; onPick: () => void; onHover?: (v: boolean) => void; style?: React.CSSProperties;
}) {
  const core = m.group !== "int";
  return (
    <button
      type="button"
      className={`sm-tile sm-${state}${core ? "" : " sm-int"}`}
      style={{ ...style, ["--c" as string]: m.color }}
      aria-pressed={state === "sel"}
      aria-label={`${m.name[locale]}, ${m.sub[locale]}`}
      onClick={onPick}
      onMouseEnter={() => onHover?.(true)}
      onMouseLeave={() => onHover?.(false)}
      onFocus={() => onHover?.(true)}
      onBlur={() => onHover?.(false)}
    >
      <span className="sm-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: m.icon }} />
      </span>
      <span className="sm-txt">
        <b>{m.title[locale]}</b>
        <span>{core ? <><em>{m.code}</em> · {m.sub[locale]}</> : m.sub[locale]}</span>
      </span>
    </button>
  );
}

export default function SolutionMap({ locale }: { locale: Locale }) {
  const tx = TX[locale];
  const [sel, setSel] = useState<string | null>(null);
  const [flow, setFlow] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [dx, setDx] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const k = Math.min(1.2, e.contentRect.width / W);
      setScale(k);
      setDx(Math.max(0, (e.contentRect.width - W * k) / 2));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fl = flow ? FLOWS.find((f) => f.id === flow) ?? null : null;
  const focus = sel ?? (fl ? null : hover);
  const { on, onA } = useMemo(() => {
    if (focus) {
      const m = BY_ID[focus];
      return { on: new Set([focus, ...m.links]), onA: new Set(ARROWS.filter((a) => a.ends.includes(focus)).map((a) => a.id)) };
    }
    if (fl) return { on: new Set(fl.mods), onA: new Set(fl.arrows) };
    return { on: null as Set<string> | null, onA: null as Set<string> | null };
  }, [focus, fl]);

  const stateOf = (id: string): "on" | "sel" | "dim" | "idle" =>
    id === sel ? "sel" : !on ? "idle" : on.has(id) ? "on" : "dim";

  const pick = (id: string) => {
    setFlow(null);
    setSel((cur) => (cur === id ? null : id));
  };
  const pickFlow = (id: string) => {
    setSel(null);
    setFlow((cur) => (cur === id ? null : id));
  };
  const reset = () => { setSel(null); setFlow(null); };

  useEffect(() => {
    if ((sel || flow) && panelRef.current && window.matchMedia("(max-width: 899px)").matches) {
      panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [sel, flow]);

  const m = sel ? BY_ID[sel] : null;

  return (
    <div className="sm">
      <div className="sm-bar">
        <span className="sm-bar-lbl">{tx.flows}</span>
        <div className="sm-tabs" role="group" aria-label={tx.flows}>
          {FLOWS.map((f) => (
            <button key={f.id} type="button" className={`sm-tab${flow === f.id ? " is-on" : ""}`} aria-pressed={flow === f.id} onClick={() => pickFlow(f.id)}>
              {f.name[locale]}
            </button>
          ))}
        </div>
        <ul className="sm-legend" aria-hidden="true">
          {(["scm", "mfg", "fin", "int"] as const).map((g) => <li key={g} className={`lg-${g}`}>{tx.groups[g]}</li>)}
        </ul>
      </div>

      <p className="sm-hint">{tx.hint}</p>

      {/* Màn hình rộng: sơ đồ có mũi tên, co giãn theo khung */}
      <div className="sm-canvas" ref={boxRef} style={{ height: H * scale }}>
        <div className="sm-stage" style={{ width: W, height: H, left: dx, transform: `scale(${scale})` }}>
          <div className="sm-band" aria-hidden="true">
            <b>{tx.band}</b>
            <span>{tx.bandSub}</span>
          </div>
          <svg className="sm-arrows" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
            <defs>
              <marker id="sm-head" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" fill="context-stroke" />
              </marker>
            </defs>
            {ARROWS.map((a) => {
              const lit = onA?.has(a.id);
              return <path key={a.id} d={a.d} className={`sm-arrow${!onA ? "" : lit ? " is-lit" : " is-dim"}`} markerEnd="url(#sm-head)" />;
            })}
          </svg>
          {MODS.map((t) => (
            <Tile key={t.id} m={t} locale={locale} state={stateOf(t.id)} onPick={() => pick(t.id)} onHover={(v) => setHover(v ? t.id : null)}
              style={{ position: "absolute", left: t.x, top: t.y, width: t.w, height: t.h }} />
          ))}
        </div>
      </div>

      {/* Điện thoại: danh sách theo nhóm */}
      <div className="sm-list">
        {(["scm", "mfg", "fin", "int"] as const).map((g) => (
          <div key={g} className="sm-group">
            <h3 className={`lg-${g}`}>{g === "int" ? tx.band : tx.groups[g]}</h3>
            <div className="sm-group-grid">
              {(g === "int" ? INTEG : CORE.filter((x) => x.group === g)).map((t) => (
                <Tile key={t.id} m={t} locale={locale} state={stateOf(t.id)} onPick={() => pick(t.id)} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="sm-panel" ref={panelRef} aria-live="polite">
        {m ? (
          <div className="sm-detail" key={m.id}>
            <div className="sm-detail-head">
              <span className="sm-ico lg" style={{ ["--c" as string]: m.color }} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: m.icon }} />
              </span>
              <div>
                <p className="sm-eyebrow">{m.code} · {tx.groups[m.group]}</p>
                <h3>{m.name[locale]}</h3>
              </div>
              <button type="button" className="sm-clear" onClick={reset}>{tx.clear} ✕</button>
            </div>
            <div className="sm-cols">
              <div><h4>{tx.what}</h4><p>{m.desc[locale]}</p></div>
              <div className="sm-aron"><h4>{tx.aron}</h4><p>{m.aron[locale]}</p></div>
              <div>
                <h4>{tx.links}</h4>
                <div className="sm-chips">
                  {m.links.map((id) => (
                    <button key={id} type="button" className="sm-chip" style={{ ["--c" as string]: BY_ID[id].color }} onClick={() => pick(id)}>
                      {BY_ID[id].name[locale]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : fl ? (
          <div className="sm-detail" key={fl.id}>
            <div className="sm-detail-head">
              <div>
                <p className="sm-eyebrow">{tx.steps}</p>
                <h3>{fl.name[locale]}</h3>
                <p className="sm-flow-desc">{fl.desc[locale]}</p>
              </div>
              <button type="button" className="sm-clear" onClick={reset}>{tx.clear} ✕</button>
            </div>
            <ol className="sm-steps">
              {fl.steps.map((s, i) => (
                <li key={i} style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="sm-n">{i + 1}</span>
                  <b>{s.t[locale]}</b>
                  <span>{s.d[locale]}</span>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="sm-intro">
            <div>
              <h3>{tx.introTitle}</h3>
              <p>{tx.introText}</p>
            </div>
            <ul className="sm-stats">
              {tx.stats.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}
            </ul>
          </div>
        )}
      </div>

      <div className="sm-cta">
        <div>
          <h3>{tx.ctaTitle}</h3>
          <p>{tx.ctaText}</p>
        </div>
        <Link className="btn" href={`/${locale}/contact-us/`}>{tx.cta}</Link>
      </div>
    </div>
  );
}
