"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Hiệu ứng nhẹ theo phong cách Redwood (v5):
 *  1. Icon tự vẽ nét khi cuộn tới.
 *  2. Mảng màu trang trí của từng section trôi nhẹ theo cuộn (parallax) — chỉ màn hình rộng.
 *  3. Chuyển trang bằng View Transitions: thẻ được bấm phóng thành banner trang con.
 *  4. Thẻ nghiêng nhẹ theo chuột, ánh sáng chạy theo viền — chỉ thiết bị có chuột.
 * Người dùng bật "giảm chuyển động" thì tắt hết. Trình duyệt không hỗ trợ thì trang vẫn chạy bình thường.
 */
const CARDS = ".feature, .tile, .post-card, .info-card, .client-card, .st-map";
const DRAW_IMG = ".ico-tile img.ico-img, .tile img.ico-img";
const DRAW_SVG = ".sm-ico > svg, .st-node i > svg";
const SHAPES = "path, line, polyline, polygon, rect, circle, ellipse";

const svgCache = new Map<string, Promise<string>>();
const loadSvg = (src: string) => {
  if (!svgCache.has(src)) svgCache.set(src, fetch(src).then((r) => (r.ok ? r.text() : "")).catch(() => ""));
  return svgCache.get(src)!;
};

function prepDraw(svg: SVGSVGElement) {
  svg.classList.add("ico-draw");
  svg.querySelectorAll(SHAPES).forEach((el) => el.setAttribute("pathLength", "1"));
}

export default function Fx() {
  const path = usePathname();
  const router = useRouter();
  const navDone = useRef<(() => void) | null>(null);

  // Báo cho View Transition biết trang mới đã hiển thị
  useEffect(() => {
    navDone.current?.();
    navDone.current = null;
  }, [path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 900px)").matches;
    const cleanups: (() => void)[] = [];
    let cancelled = false;

    /* 1. Icon tự vẽ nét */
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const el = e.target as Element;
          if (el instanceof SVGSVGElement) {
            requestAnimationFrame(() => el.classList.add("drawn"));
            continue;
          }
          const img = el as HTMLImageElement;
          const src = img.getAttribute("src") || "";
          loadSvg(src).then((txt) => {
            if (cancelled || !txt.includes("<svg") || !img.isConnected) return;
            const doc = new DOMParser().parseFromString(txt, "image/svg+xml");
            const svg = doc.documentElement as unknown as SVGSVGElement;
            if (svg.nodeName !== "svg" || svg.querySelector("script, foreignObject")) return;
            svg.removeAttribute("width");
            svg.removeAttribute("height");
            svg.setAttribute("aria-hidden", "true");
            svg.setAttribute("class", "ico-img ico-inline");
            svg.style.width = `${img.width || 40}px`;
            svg.style.height = `${img.height || 40}px`;
            prepDraw(svg);
            const node = document.importNode(svg, true) as SVGSVGElement;
            img.style.display = "none"; // giữ thẻ img cho React, chỉ ẩn đi
            img.after(node);
            requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add("drawn")));
          });
        }
      }, { threshold: 0.35 });
      const scan = () => {
        document.querySelectorAll<HTMLImageElement>(DRAW_IMG).forEach((img) => {
          if (img.dataset.fx || !/\.svg($|\?)/.test(img.getAttribute("src") || "")) return;
          img.dataset.fx = "1";
          io.observe(img);
        });
        document.querySelectorAll<SVGSVGElement>(DRAW_SVG).forEach((svg) => {
          if (svg.classList.contains("ico-draw")) return;
          prepDraw(svg);
          io.observe(svg);
        });
      };
      const t = window.setTimeout(scan, 120);
      // Sơ đồ giải pháp vẽ lại icon khi đổi lựa chọn: quét thêm khi DOM đổi
      let pending = 0;
      const mo = new MutationObserver(() => { if (!pending) pending = requestAnimationFrame(() => { pending = 0; scan(); }); });
      mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
      cleanups.push(() => { clearTimeout(t); cancelAnimationFrame(pending); io.disconnect(); mo.disconnect(); });
    }

    /* 2. Parallax mảng màu */
    if (wide) {
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = window.innerHeight;
        document.querySelectorAll<HTMLElement>("main .section").forEach((s) => {
          const r = s.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const d = r.top + r.height / 2 - vh / 2;
          s.style.setProperty("--pxa", `${(d * -0.12).toFixed(1)}px`);
          s.style.setProperty("--pxb", `${(d * 0.08).toFixed(1)}px`);
        });
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); });
    }

    /* 4. Thẻ nghiêng theo chuột + ánh sáng viền */
    if (fine) {
      let active: HTMLElement | null = null;
      let raf = 0;
      let last: PointerEvent | null = null;
      const paint = () => {
        raf = 0;
        if (!active || !last) return;
        const r = active.getBoundingClientRect();
        const x = (last.clientX - r.left) / r.width;
        const y = (last.clientY - r.top) / r.height;
        const max = active.matches(".st-map") ? 3 : 5;
        active.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        active.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        active.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateY(-4px)`;
      };
      const leave = () => {
        if (!active) return;
        active.classList.remove("fx-on");
        active.style.removeProperty("transform");
        active = null;
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const card = (e.target as Element).closest?.(CARDS) as HTMLElement | null;
        if (card !== active) {
          leave();
          if (card) {
            active = card;
            card.classList.add("fx-tilt", "fx-on");
            // tải trước trang đích để chuyển cảnh không phải chờ
            const a = card.matches("a[href]") ? (card as HTMLAnchorElement) : card.querySelector<HTMLAnchorElement>("a[href]");
            if (a && a.origin === location.origin) router.prefetch(a.pathname);
          }
        }
        last = e;
        if (active && !raf) raf = requestAnimationFrame(paint);
      };
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
      window.addEventListener("blur", leave);
      cleanups.push(() => {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", leave);
        window.removeEventListener("blur", leave);
        cancelAnimationFrame(raf);
        leave();
      });
    }

    /* 3. View Transitions: thẻ → banner trang con */
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> } };
    if (doc.startViewTransition) {
      const onClick = (e: MouseEvent) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
        const card = a?.closest(CARDS) as HTMLElement | null;
        if (!a || !card || a.target === "_blank" || a.hasAttribute("download")) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || url.pathname === location.pathname) return;
        // Chặn trước khi Link của Next xử lý (bắt ở pha capture trên window), rồi tự điều hướng bên trong View Transition
        e.preventDefault();
        e.stopPropagation();
        leave4(card);
        card.style.viewTransitionName = "vt-card";
        const root = document.documentElement;
        const vt = doc.startViewTransition!(async () => {
          card.style.viewTransitionName = "";
          root.classList.add("vt-go");
          await new Promise<void>((done) => {
            navDone.current = done;
            router.push(url.pathname + url.search + url.hash);
            window.setTimeout(done, 2500); // phòng khi trang chậm
          });
          // (không dùng requestAnimationFrame ở đây: trong lúc chuyển cảnh trình duyệt tạm dừng vẽ khung hình)
          await new Promise((r) => setTimeout(r, 0));
        });
        vt.finished.finally(() => root.classList.remove("vt-go"));
      };
      const leave4 = (card: HTMLElement) => { card.classList.remove("fx-on"); card.style.removeProperty("transform"); };
      window.addEventListener("click", onClick, true);
      cleanups.push(() => window.removeEventListener("click", onClick, true));
    }

    return () => { cancelled = true; cleanups.forEach((f) => f()); };
  }, [path, router]);

  return null;
}
