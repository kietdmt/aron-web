"use client";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { FxConfig, FxId } from "@/lib/seasonal";
import "@/styles/seasonal.css";

/**
 * Lớp hiệu ứng mùa lễ (vẽ bằng một canvas, dùng ảnh mẫu dựng sẵn để nhẹ máy):
 *  - Noel: tuyết 3 lớp chiều sâu (xa mờ, gần nhoè như ánh đèn, bông tuyết pha lê), gió + lệch theo chuột; dây đèn phát sáng dưới thanh menu.
 *  - Tết Dương lịch: pháo hoa nhiều kiểu (hoa tròn, vòng, liễu rủ, kim tuyến), màn kết các hạt sáng ghép thành số năm. Một lần mỗi phiên.
 *  - Tết Nguyên đán: hai đèn lồng đung đưa, hoa mai và hoa đào lật cánh khi rơi, kim tuyến vàng lấp lánh.
 * Không chặn thao tác, dừng khi khách chuyển tab, giảm hạt trên điện thoại; chế độ giảm chuyển động chỉ hiện lời chúc.
 * Xem thử: thêm ?fx=noel | newyear | tet vào địa chỉ trang.
 */
const ORDER: FxId[] = ["tet", "newyear", "noel"];
const DEFAULT_GREET: Record<FxId, { vi: string; en: string }> = {
  noel: { vi: "Giáng sinh an lành từ ARON", en: "Merry Christmas from ARON" },
  newyear: { vi: "Chúc mừng năm mới", en: "Happy New Year" },
  tet: { vi: "Chúc mừng năm mới · An khang thịnh vượng", en: "Happy Lunar New Year · Prosperity and peace" },
};
const TX = { vi: { off: "Tắt hiệu ứng", on: "Bật lại hiệu ứng mùa lễ" }, en: { off: "Turn off effects", on: "Turn seasonal effects back on" } };
const todayVN = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

function pick(list: FxConfig[]): FxConfig | null {
  const q = new URLSearchParams(location.search).get("fx");
  if (q === "noel" || q === "newyear" || q === "tet") {
    return list.find((x) => x.id === q) ?? { id: q, start: "preview", end: "preview", intensity: "light", greeting: DEFAULT_GREET[q] };
  }
  const d = todayVN();
  for (const id of ORDER) {
    const c = list.find((x) => x.id === id && x.start <= d && d <= x.end);
    if (c) return c;
  }
  return null;
}

/* ---------- ảnh mẫu dựng sẵn ---------- */
type Spr = HTMLCanvasElement;
const mk = (w: number, h = w) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

/** Chấm sáng toả mờ (tuyết, bóng đèn, pháo hoa). color dạng rgba(r,g,b,1). */
function glow(color: string, size = 64, core = 0.18): Spr {
  const c = mk(size), g = c.getContext("2d")!, r = size / 2;
  const base = color.replace(/,\s*[\d.]+\)$/, "");
  const grd = g.createRadialGradient(r, r, 0, r, r, r);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(core, `${base},1)`);
  grd.addColorStop(0.45, `${base},.32)`);
  grd.addColorStop(1, `${base},0)`);
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  return c;
}
/** Bông tuyết pha lê 6 nhánh. */
function crystal(size = 72): Spr {
  const c = mk(size), g = c.getContext("2d")!, r = size / 2;
  g.translate(r, r);
  g.shadowColor = "rgba(120, 175, 215, .95)"; g.shadowBlur = 5;
  g.strokeStyle = "rgba(255,255,255,.98)"; g.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * 0.84); g.stroke();
    g.lineWidth = 1.7;
    for (const [d, l] of [[0.32, 0.2], [0.55, 0.16], [0.74, 0.1]] as const) {
      g.beginPath(); g.moveTo(0, -r * d); g.lineTo(r * l, -r * (d + l * 0.9)); g.moveTo(0, -r * d); g.lineTo(-r * l, -r * (d + l * 0.9)); g.stroke();
    }
    g.rotate(Math.PI / 3);
  }
  g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, r * 0.1, 0, Math.PI * 2); g.fill();
  return c;
}
/** Hoa 5 cánh có chuyển màu (mai / đào). */
function blossom(size: number, inner: string, outer: string, center: string): Spr {
  const c = mk(size), g = c.getContext("2d")!, r = size / 2;
  g.translate(r, r);
  for (let i = 0; i < 5; i++) {
    g.save(); g.rotate((i * Math.PI * 2) / 5);
    const grd = g.createLinearGradient(0, 0, 0, -r * 0.95);
    grd.addColorStop(0, inner); grd.addColorStop(1, outer);
    g.fillStyle = grd;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(r * 0.52, -r * 0.18, r * 0.56, -r * 0.86, r * 0.12, -r * 0.95);
    g.quadraticCurveTo(0, -r * 0.83, -r * 0.12, -r * 0.95);
    g.bezierCurveTo(-r * 0.56, -r * 0.86, -r * 0.52, -r * 0.18, 0, 0);
    g.fill(); g.restore();
  }
  g.fillStyle = center;
  for (let i = 0; i < 10; i++) { // nhị hoa
    const a = (i / 10) * Math.PI * 2;
    g.beginPath(); g.arc(Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25, r * 0.05, 0, Math.PI * 2); g.fill();
  }
  g.beginPath(); g.arc(0, 0, r * 0.13, 0, Math.PI * 2); g.fill();
  return c;
}
/** Một cánh hoa rời. */
function petal(size: number, inner: string, outer: string): Spr {
  const c = mk(size), g = c.getContext("2d")!, r = size / 2;
  g.translate(r, r);
  const grd = g.createLinearGradient(0, r * 0.8, 0, -r * 0.8);
  grd.addColorStop(0, inner); grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(0, r * 0.8);
  g.bezierCurveTo(r * 0.7, r * 0.3, r * 0.5, -r * 0.7, 0, -r * 0.8);
  g.bezierCurveTo(-r * 0.5, -r * 0.7, -r * 0.7, r * 0.3, 0, r * 0.8);
  g.fill();
  return c;
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pickOne = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export default function SeasonalFx({ list, locale }: { list: FxConfig[]; locale: Locale }) {
  const [fx, setFx] = useState<FxConfig | null>(null);
  const [showPill, setShowPill] = useState(false);
  const [off, setOff] = useState(false); // khách đã bấm tắt: chỉ còn nút tròn nhỏ để bật lại
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = pick(list);
    if (!c) return;
    // Xem thử (?fx=...) luôn hiện, kể cả khi trước đó đã bấm "Tắt hiệu ứng" trên máy này
    const preview = new URLSearchParams(location.search).has("fx");
    let wasOff = false;
    try { wasOff = !preview && localStorage.getItem(`aron-fx-off-${c.id}-${c.start}`) === "1"; } catch { /* bỏ qua */ }
    setFx(c);
    setOff(wasOff);
    const t = window.setTimeout(() => setShowPill(true), 1400);
    return () => clearTimeout(t);
  }, [list]);

  useEffect(() => {
    if (!fx || off) return;
    const root = document.documentElement;
    const cls = `fx-${fx.id}`;
    root.classList.add(cls);
    const done = () => root.classList.remove(cls);
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !cv || !ctx) return done;

    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const mult = (fx.intensity === "medium" ? 1.7 : 1) * (mobile ? 0.5 : 1);
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    let W = 0, H = 0, raf = 0, running = true, last = performance.now(), mx = 0, my = 0, tmx = 0, tmy = 0;
    const t0 = last;
    const resize = () => {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onMove = (e: PointerEvent) => { tmx = (e.clientX / W - 0.5) * 2; tmy = (e.clientY / H - 0.5) * 2; };
    const header = document.querySelector<HTMLElement>(".site-header");
    const headerBottom = () => { const r = header?.getBoundingClientRect(); return r && r.bottom > 0 ? r.bottom : 0; };

    /* ===== NOEL ===== */
    type Flake = { x: number; y: number; z: number; r: number; vy: number; ph: number; spin: number; a: number; kind: 0 | 1 | 2 };
    let flakes: Flake[] = [];
    let sprSnow: Spr | null = null, sprBokeh: Spr | null = null, sprCrystal: Spr | null = null, bulbs: Spr[] = [];
    const BULB = ["rgba(255,196,110,1)", "rgba(255,120,95,1)", "rgba(150,225,210,1)", "rgba(255,170,200,1)", "rgba(170,210,255,1)", "rgba(190,240,150,1)"];

    /* ===== TẾT NGUYÊN ĐÁN ===== */
    type Bloom = { x: number; y: number; z: number; s: number; vy: number; ph: number; fl: number; vfl: number; a: number; va: number; spr: Spr };
    let blooms: Bloom[] = [];
    let glints: { x: number; y: number; ph: number; s: number }[] = [];
    let sprGold: Spr | null = null;

    /* ===== TẾT DƯƠNG LỊCH ===== */
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; decay: number; size: number; spr: Spr; drag: number; grav: number; glitter: boolean; tx?: number; ty?: number; hold?: number };
    type Kind = "peony" | "ring" | "willow" | "crackle";
    type Rocket = { x: number; y: number; vx: number; vy: number; ty: number; kind: Kind; spr: Spr };
    let sparks: Spark[] = [], rockets: Rocket[] = [], shots: { at: number; done: boolean; kind: Kind }[] = [];
    let fwEnd = 0, finaleAt = 0, finaleDone = false;
    let FW: Spr[] = [], fwGold: Spr | null = null, flash: Spr | null = null;

    if (fx.id === "noel") {
      sprSnow = glow("rgba(255,255,255,1)", 32, 0.35);
      sprBokeh = glow("rgba(235,245,255,1)", 96, 0.05);
      sprCrystal = crystal(72);
      bulbs = BULB.map((c) => glow(c, 64, 0.16));
      const n = Math.round(120 * mult);
      flakes = Array.from({ length: n }, () => {
        const z = Math.random(); // 0 xa → 1 gần
        const kind: Flake["kind"] = z > 0.9 ? 2 : z > 0.8 ? 1 : 0; // 2 = bông pha lê, 1 = ánh đèn nhoè
        return { x: rnd(0, W), y: rnd(-H, H), z, r: kind === 2 ? rnd(9, 15) : kind === 1 ? rnd(10, 18) : 1.4 + z * 3.6, vy: 0.25 + z * 1.15, ph: rnd(0, 6.28), spin: rnd(-0.008, 0.008), a: rnd(0, 6.28), kind };
      });
    } else if (fx.id === "tet") {
      const mai = [blossom(64, "#FFF3B0", "#F5B21F", "#C7741A"), blossom(64, "#FFE88A", "#F09A1A", "#B4581A")];
      const dao = [blossom(64, "#FFF0F4", "#F49AB5", "#C2466F"), blossom(64, "#FFE3EA", "#EE7FA2", "#A93762")];
      const pet = [petal(40, "#FFE07A", "#F3A51C"), petal(40, "#FFD6E1", "#F08DAB")];
      sprGold = glow("rgba(255,210,120,1)", 32, 0.25);
      const n = Math.round(50 * mult);
      blooms = Array.from({ length: n }, () => {
        const z = Math.random(), r = Math.random();
        const isPetal = r >= 0.72;
        const spr = r < 0.38 ? pickOne(mai) : r < 0.72 ? pickOne(dao) : pickOne(pet);
        return { x: rnd(0, W), y: rnd(-H, H), z, s: (isPetal ? 11 : 18) + z * (isPetal ? 10 : 18), vy: 0.35 + z * 0.9, ph: rnd(0, 6.28), fl: rnd(0, 6.28), vfl: rnd(0.02, 0.05), a: rnd(0, 6.28), va: rnd(-0.015, 0.015), spr };
      });
      glints = Array.from({ length: Math.round(18 * mult) }, () => ({ x: rnd(0, 1), y: rnd(0, 1), ph: rnd(0, 6.28), s: rnd(6, 14) }));
    } else {
      let played = false;
      try { played = sessionStorage.getItem("aron-fx-fw") === "1"; sessionStorage.setItem("aron-fx-fw", "1"); } catch { /* bỏ qua */ }
      if (played && fx.start !== "preview") return done;
      FW = ["rgba(240,170,60,1)", "rgba(232,100,70,1)", "rgba(232,110,160,1)", "rgba(60,170,160,1)", "rgba(150,110,220,1)", "rgba(90,150,215,1)"].map((c) => glow(c, 48, 0.12));
      fwGold = glow("rgba(238,170,50,1)", 48, 0.12);
      flash = glow("rgba(255,235,200,1)", 64, 0.1);
      const kinds: Kind[] = ["peony", "ring", "willow", "crackle", "peony", "willow", "ring", "crackle", "peony"];
      const n = mobile ? 5 : 9;
      shots = Array.from({ length: n }, (_, i) => ({ at: 200 + i * 520 + rnd(0, 180), done: false, kind: kinds[i % kinds.length] }));
      finaleAt = shots[n - 1].at + 900;
      fwEnd = finaleAt + 6400;
    }

    /* ---------- pháo hoa ---------- */
    const launch = (kind: Kind) => {
      rockets.push({ x: rnd(W * 0.12, W * 0.88), y: H + 10, vx: rnd(-0.6, 0.6), vy: -rnd(10.5, 13), ty: rnd(H * 0.14, H * 0.42), kind, spr: pickOne(FW) });
    };
    const burst = (r: Rocket) => {
      const big = mobile ? 0.6 : 1;
      if (r.kind === "willow") {
        const k = Math.round(90 * big);
        for (let i = 0; i < k; i++) {
          const a = rnd(0, Math.PI * 2), sp = rnd(1, 4.2);
          sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rnd(0.0045, 0.007), size: rnd(10, 16), spr: fwGold!, drag: 0.975, grav: 0.045, glitter: Math.random() < 0.35 });
        }
      } else if (r.kind === "ring") {
        const k = Math.round(64 * big), tilt = rnd(0.35, 0.75), rot = rnd(0, Math.PI);
        for (let i = 0; i < k; i++) {
          const a = (i / k) * Math.PI * 2, sp = 4.2;
          const ex = Math.cos(a) * sp, ey = Math.sin(a) * sp * tilt;
          sparks.push({ x: r.x, y: r.y, vx: ex * Math.cos(rot) - ey * Math.sin(rot), vy: ex * Math.sin(rot) + ey * Math.cos(rot), life: 1, decay: rnd(0.011, 0.014), size: rnd(12, 16), spr: r.spr, drag: 0.965, grav: 0.02, glitter: false });
        }
      } else {
        const k = Math.round((r.kind === "crackle" ? 70 : 110) * big);
        const spr2 = pickOne(FW);
        for (let i = 0; i < k; i++) {
          const a = rnd(0, Math.PI * 2), sp = Math.sqrt(Math.random()) * 5.2;
          sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rnd(0.009, 0.014), size: rnd(11, 17), spr: i % 4 ? r.spr : spr2, drag: 0.968, grav: 0.035, glitter: r.kind === "crackle" });
        }
      }
      sparks.push({ x: r.x, y: r.y, vx: 0, vy: 0, life: 0.6, decay: 0.08, size: 54, spr: flash!, drag: 1, grav: 0, glitter: false }); // chớp sáng nhỏ
    };
    const finale = () => {
      // các hạt sáng bay lên ghép thành số năm
      const now = new Date();
      const yr = fx.start === "preview" ? String(now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()) : fx.end.slice(0, 4);
      const fs = Math.min(W * (mobile ? 0.3 : 0.2), 230);
      const off = mk(Math.ceil(fs * 2.7), Math.ceil(fs * 1.15)), g = off.getContext("2d")!;
      g.fillStyle = "#fff"; g.font = `800 ${fs}px Montserrat, system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(yr, off.width / 2, off.height / 2);
      const data = g.getImageData(0, 0, off.width, off.height).data;
      const step = mobile ? 6 : 7, cx = W / 2, cy = H * 0.36;
      for (let y = 0; y < off.height; y += step) for (let x = 0; x < off.width; x += step) {
        if (data[(y * off.width + x) * 4 + 3] < 128) continue;
        sparks.push({ x: cx + rnd(-40, 40), y: H + rnd(0, 60), vx: 0, vy: 0, life: 1, decay: 0, size: rnd(9, 13), spr: Math.random() < 0.88 ? fwGold! : pickOne(FW), drag: 1, grav: 0, glitter: true, tx: cx + x - off.width / 2, ty: cy + y - off.height / 2, hold: rnd(-12, 0) });
      }
    };

    /* ---------- vẽ từng khung ---------- */
    const drawNoel = (t: number, dt: number) => {
      ctx.clearRect(0, 0, W, H);
      const wind = Math.sin(t * 0.00023) * 0.55 + Math.sin(t * 0.0011) * 0.25;
      for (const f of flakes) {
        f.ph += 0.01 * dt;
        f.y += f.vy * dt;
        f.x += (wind * (0.4 + f.z) + Math.sin(f.ph) * 0.35) * dt;
        f.a += f.spin * dt;
        if (f.y > H + 30) { f.y = -30; f.x = rnd(-40, W + 40); }
        if (f.x < -40) f.x = W + 40; else if (f.x > W + 40) f.x = -40;
        const px = f.x + mx * f.z * 18, py = f.y + my * f.z * 10; // hạt gần lệch theo chuột nhiều hơn
        if (f.kind === 0) {
          const s = f.r * 2.6;
          ctx.globalAlpha = 0.55 + f.z * 0.45;
          ctx.drawImage(sprSnow!, px - s / 2, py - s / 2, s, s);
        } else if (f.kind === 1) {
          ctx.globalAlpha = 0.2 + Math.sin(f.ph * 0.7) * 0.06;
          ctx.drawImage(sprBokeh!, px - f.r, py - f.r, f.r * 2, f.r * 2);
        } else {
          ctx.globalAlpha = 0.95;
          ctx.save(); ctx.translate(px, py); ctx.rotate(f.a);
          ctx.drawImage(sprCrystal!, -f.r, -f.r, f.r * 2, f.r * 2);
          ctx.restore();
        }
      }
      // dây đèn phát sáng dưới thanh menu
      const hb = headerBottom();
      if (hb) {
        const gap = mobile ? 70 : 96, sag = mobile ? 9 : 13, top = hb + 1;
        const yAt = (u: number) => top + sag * 4 * u * (1 - u);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(80, 70, 62, .9)"; ctx.lineWidth = 1.3;
        ctx.beginPath();
        for (let x = -gap; x < W + gap; x += gap) { ctx.moveTo(x, top); ctx.quadraticCurveTo(x + gap / 2, top + sag * 2, x + gap, top); }
        ctx.stroke();
        let i = 0;
        const s = mobile ? 30 : 42;
        for (let x = -gap; x < W + gap; x += gap) {
          for (const u of [0.22, 0.5, 0.78]) {
            const bx = x + gap * u, by = yAt(u);
            const tw = 0.45 + 0.55 * Math.sin(t * 0.0026 + i * 1.9) ** 2;
            ctx.globalAlpha = 1; ctx.fillStyle = "#4a443e"; ctx.fillRect(bx - 2, by, 4, 4);
            ctx.globalAlpha = tw;
            ctx.drawImage(bulbs[i % bulbs.length], bx - s / 2, by + 10 - s / 2, s, s);
            i++;
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const lantern = (x: number, top: number, len: number, angle: number, s: number, t: number) => {
      ctx.save();
      ctx.translate(x, top); ctx.rotate(angle);
      ctx.strokeStyle = "rgba(120, 70, 30, .9)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len); ctx.stroke();
      ctx.translate(0, len);
      const cyc = s * 0.62;
      const glowR = s * 1.6;
      const gl = ctx.createRadialGradient(0, cyc, 0, 0, cyc, glowR);
      gl.addColorStop(0, `rgba(255, 150, 80, ${0.34 + 0.08 * Math.sin(t * 0.003)})`); gl.addColorStop(1, "rgba(255,150,80,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, cyc, glowR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#D9A441"; ctx.fillRect(-s * 0.28, 0, s * 0.56, s * 0.13);
      const body = ctx.createRadialGradient(-s * 0.15, s * 0.5, s * 0.05, 0, cyc, s * 0.62);
      body.addColorStop(0, "#FF7A55"); body.addColorStop(0.55, "#D4282A"); body.addColorStop(1, "#8E1418");
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.ellipse(0, cyc, s * 0.5, s * 0.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255, 200, 120, .55)"; ctx.lineWidth = 1;
      for (const k of [0.25, 0.6]) { ctx.beginPath(); ctx.ellipse(0, cyc, s * 0.5 * k, s * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = "#D9A441"; ctx.fillRect(-s * 0.22, s * 1.1, s * 0.44, s * 0.11);
      ctx.strokeStyle = "#C8282A"; ctx.lineWidth = 1.3;
      for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * s * 0.05, s * 1.21); ctx.lineTo(k * s * 0.07 + Math.sin(t * 0.004 + k) * 1.5, s * 1.66); ctx.stroke(); }
      ctx.restore();
    };

    const drawTet = (t: number, dt: number) => {
      ctx.clearRect(0, 0, W, H);
      const wind = Math.sin(t * 0.0002) * 0.5 + 0.25;
      for (const b of blooms) {
        b.ph += 0.012 * dt; b.fl += b.vfl * dt; b.a += b.va * dt;
        b.y += b.vy * dt;
        b.x += (wind * (0.4 + b.z) + Math.sin(b.ph) * 0.6) * dt;
        if (b.y > H + 30) { b.y = -30; b.x = rnd(-40, W); }
        if (b.x > W + 40) b.x = -40;
        const px = b.x + mx * b.z * 16, py = b.y + my * b.z * 8;
        ctx.save();
        ctx.translate(px, py); ctx.rotate(b.a);
        ctx.scale(Math.max(0.12, Math.abs(Math.cos(b.fl))), 1); // lật cánh như đang bay
        ctx.globalAlpha = 0.6 + b.z * 0.4;
        ctx.drawImage(b.spr, -b.s / 2, -b.s / 2, b.s, b.s);
        ctx.restore();
      }
      for (const g of glints) { // kim tuyến vàng lấp lánh
        g.ph += 0.03 * dt;
        const a = Math.max(0, Math.sin(g.ph)) ** 6;
        if (a < 0.02) continue;
        ctx.globalAlpha = a;
        ctx.drawImage(sprGold!, g.x * W - g.s / 2, g.y * H - g.s / 2, g.s, g.s);
      }
      ctx.globalAlpha = 1;
      if (W > 520) {
        const hb = headerBottom(), s = mobile ? 34 : 58, len = mobile ? 16 : 26;
        lantern(Math.max(30, W * 0.035), hb - 2, len, Math.sin(t * 0.0016) * 0.12, s, t);
        lantern(W - Math.max(30, W * 0.035), hb - 2, len + 16, Math.sin(t * 0.0016 + 1.3) * 0.12, s * 0.88, t);
      }
    };

    const drawFireworks = (t: number, dt: number) => {
      for (const s of shots) if (!s.done && t >= s.at) { s.done = true; launch(s.kind); }
      if (!finaleDone && t >= finaleAt) { finaleDone = true; finale(); }
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.5, 0.22 * dt)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      rockets = rockets.filter((r) => {
        r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.16 * dt;
        ctx.globalAlpha = 0.95;
        ctx.drawImage(r.spr, r.x - 8, r.y - 8, 16, 16);
        if (Math.random() < 0.85) sparks.push({ x: r.x, y: r.y + 4, vx: rnd(-0.3, 0.3), vy: rnd(0.5, 1.4), life: 0.7, decay: 0.03, size: 8, spr: fwGold!, drag: 0.96, grav: 0.02, glitter: false });
        if (r.y <= r.ty || r.vy > -1.5) { burst(r); return false; }
        return true;
      });
      const next: Spark[] = [];
      for (const p of sparks) {
        if (p.tx !== undefined) {
          // hạt ghép chữ: bay tới vị trí, giữ lấp lánh, rồi rơi xuống
          p.hold = (p.hold ?? 0) + dt;
          if (p.hold < 0) { next.push(p); continue; }
          if (p.hold < 100) { p.x += (p.tx - p.x) * 0.075 * dt; p.y += (p.ty! - p.y) * 0.075 * dt; }
          else if (p.hold < 260) { p.x += Math.sin(p.hold * 0.2 + p.tx) * 0.05; }
          else { p.vy += 0.03 * dt; p.y += p.vy * dt; p.life -= 0.012 * dt; }
        } else {
          p.vx *= p.drag ** dt; p.vy = p.vy * p.drag ** dt + p.grav * dt;
          p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.decay * dt;
        }
        if (p.life <= 0) continue;
        const tw = p.glitter ? (Math.random() < (p.tx !== undefined ? 0.85 : 0.55) ? 1 : 0.3) : 1;
        ctx.globalAlpha = Math.min(1, p.life * 1.3) * tw;
        const s = p.size * (0.5 + p.life * 0.5);
        ctx.drawImage(p.spr, p.x - s / 2, p.y - s / 2, s, s);
        next.push(p);
      }
      sparks = next;
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      return !(t > fwEnd && !sparks.length && !rockets.length);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!running) return;
      const dt = Math.min(2.5, (now - last) / 16.67); // bù khi máy chậm
      last = now;
      const t = now - t0;
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      if (fx.id === "noel") drawNoel(t, dt);
      else if (fx.id === "tet") drawTet(t, dt);
      else if (!drawFireworks(t, dt)) { ctx.clearRect(0, 0, W, H); return; }
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); raf = 0; }
      else if (!running) { running = true; last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); }
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      done();
    };
  }, [fx, off]);

  if (!fx) return null;
  const turnOff = () => {
    try { if (fx.start !== "preview") localStorage.setItem(`aron-fx-off-${fx.id}-${fx.start}`, "1"); } catch { /* bỏ qua */ }
    setOff(true);
  };
  const turnOn = () => {
    try { localStorage.removeItem(`aron-fx-off-${fx.id}-${fx.start}`); } catch { /* bỏ qua */ }
    setOff(false);
    setShowPill(true);
  };
  const greet = (fx.greeting[locale] || DEFAULT_GREET[fx.id][locale]).trim();
  const icon = (
    <>
            {fx.id === "noel" ? (
              <svg viewBox="0 0 24 24"><path d="M12 2.5l4.6 6.4h-2.5l4 5.4h-3l3.6 5H5.3l3.6-5h-3l4-5.4H7.4z" fill="#2E7D5B" /><rect x="10.8" y="19.3" width="2.4" height="2.9" rx=".5" fill="#8a5a1d" /><circle cx="12" cy="2.8" r="1.6" fill="#F0C987" /><circle cx="10" cy="12" r=".9" fill="#F28B6B" /><circle cx="14" cy="16" r=".9" fill="#F0C987" /><circle cx="13" cy="9.5" r=".8" fill="#BFD8D6" /></svg>
            ) : fx.id === "newyear" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="#F0C987" strokeWidth="1.7" strokeLinecap="round"><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5" /><circle cx="12" cy="12" r="2" fill="#F28B6B" stroke="none" /></svg>
            ) : (
              <svg viewBox="-12 -12 24 24">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-5.4" rx="4.2" ry="5.8" fill="#F5B21F" transform={`rotate(${a})`} />)}<circle r="2.6" fill="#B4581A" /></svg>
            )}
    </>
  );
  if (off)
    return (
      <button type="button" className={`sfx-mini sfx-${fx.id}`} onClick={turnOn} aria-label={TX[locale].on} title={TX[locale].on}>
        <span className="sfx-ico" aria-hidden="true">{icon}</span>
      </button>
    );
  return (
    <>
      <canvas ref={canvasRef} className="sfx-canvas" aria-hidden="true" />
      {greet && (
        <div className={`sfx-pill sfx-${fx.id}${showPill ? " is-in" : ""}`} role="note">
          <span className="sfx-ico" aria-hidden="true">{icon}</span>
          <span className="sfx-text">{greet}</span>
          <button type="button" className="sfx-off" onClick={turnOff} aria-label={TX[locale].off} title={TX[locale].off}>✕</button>
        </div>
      )}
    </>
  );
}
