import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createServiceClient, hasSupabase } from "@/lib/supabase/server";
import { ChatError, chatEnabled, generate } from "@/lib/chat/providers";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

type FbPost = { id: string; message?: string; full_picture?: string; permalink_url?: string; created_time: string };

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Tách tiêu đề (câu/dòng đầu) và phần nội dung còn lại. */
function split(msg: string) {
  const text = msg.trim();
  const firstLine = text.split(/\n/)[0].trim();
  let title = firstLine.length <= 100 ? firstLine : (firstLine.match(/^.{20,100}?[.!?:](\s|$)/)?.[0] ?? firstLine.slice(0, 90) + "…").trim();
  title = title.replace(/^[#*\s]+/, "").replace(/[.:]$/, "") || "Tin từ ARON";
  const rest = text.startsWith(title) ? text.slice(title.length).trim() : text;
  return { title, rest };
}

const toMarkdown = (s: string) => s.split(/\n+/).map((l) => l.trim()).filter(Boolean).join("\n\n");

async function translateEn(title: string, excerpt: string, body: string) {
  if (!chatEnabled()) return null;
  try {
    const out = await generate(
      "You translate Vietnamese company news into natural, professional English. Keep Markdown, links and proper nouns (ARON, Oracle) unchanged. Reply with ONLY a JSON object: {\"title\":\"...\",\"excerpt\":\"...\",\"body\":\"...\"}. No code fences.",
      [{ role: "user", content: JSON.stringify({ title, excerpt, body }) }],
      4000,
    );
    const j = JSON.parse(out.replace(/^```(?:json)?|```$/gim, "").trim()) as { title?: string; excerpt?: string; body?: string };
    if (!j.title || !j.body) return null;
    return { title: j.title, excerpt: j.excerpt ?? "", body: j.body };
  } catch (e) {
    console.error("fb-sync translate", e instanceof ChatError ? e.kind : e instanceof Error ? e.message : e);
    return null;
  }
}

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const pageId = process.env.FB_PAGE_ID, token = process.env.FB_PAGE_TOKEN;
  if (!pageId || !token || !hasSupabase()) return NextResponse.json({ error: "Thiếu FB_PAGE_ID / FB_PAGE_TOKEN" }, { status: 503 });

  const ver = process.env.FB_GRAPH_VERSION || "v23.0";
  const fb = await fetch(`https://graph.facebook.com/${ver}/${encodeURIComponent(pageId)}/published_posts?fields=id,message,full_picture,permalink_url,created_time&limit=10&access_token=${encodeURIComponent(token)}`, { cache: "no-store", signal: AbortSignal.timeout(20_000) });
  if (!fb.ok) { console.error("fb-sync graph", fb.status, (await fb.text()).slice(0, 300)); return NextResponse.json({ error: "facebook", status: fb.status }, { status: 502 }); }
  const posts = ((await fb.json()) as { data?: FbPost[] }).data ?? [];

  const db = createServiceClient();
  const { data: have } = await db.from("posts").select("fb_id").in("fb_id", posts.map((p) => p.id));
  const seen = new Set((have ?? []).map((r: { fb_id: string }) => r.fb_id));
  const fresh = posts.filter((p) => !seen.has(p.id) && (p.message ?? "").trim().length >= 10).reverse().slice(0, 4);

  // Bài đã xoá/ẩn trên Facebook → chuyển bài tương ứng về Nháp (không xoá hẳn). Bỏ qua bài đã được biên tập viên chỉnh sửa.
  const hidden: string[] = [];
  if (posts.length > 0) {
    const ids = new Set(posts.map((p) => p.id));
    const oldest = posts.length >= 10 ? posts.map((p) => p.created_time).sort()[0] : "1970-01-01T00:00:00Z";
    const { data: mine } = await db.from("posts").select("id,fb_id,slug").not("fb_id", "is", null).eq("published", true).is("updated_by", null).gte("published_at", oldest);
    for (const r of (mine ?? []) as { id: string; fb_id: string; slug: string }[]) {
      if (ids.has(r.fb_id)) continue;
      const { error } = await db.from("posts").update({ published: false }).eq("id", r.id);
      if (!error) hidden.push(r.slug);
    }
  }

  const created: string[] = [];
  for (const p of fresh) {
    const { title, rest } = split(p.message!);
    const link = p.permalink_url ? `\n\n[Xem bài gốc trên Facebook](${p.permalink_url})` : "";
    const bodyVi = toMarkdown(rest || title) + link;
    const excerptVi = (rest || title).replace(/\s+/g, " ").slice(0, 180);
    const en = await translateEn(title, excerptVi, bodyVi.replace("Xem bài gốc trên Facebook", "View the original post on Facebook"));

    let cover = "";
    if (p.full_picture) {
      try {
        const img = await fetch(p.full_picture, { signal: AbortSignal.timeout(15_000) });
        const type = img.headers.get("content-type") ?? "image/jpeg";
        if (img.ok && type.startsWith("image/")) {
          const path = `fb/${p.id}.${type.includes("png") ? "png" : "jpg"}`;
          const up = await db.storage.from("media").upload(path, Buffer.from(await img.arrayBuffer()), { contentType: type, upsert: true });
          if (!up.error) cover = db.storage.from("media").getPublicUrl(path).data.publicUrl;
        }
      } catch (e) { console.error("fb-sync cover", e instanceof Error ? e.message : e); }
    }

    const d = p.created_time.slice(0, 10).replace(/-/g, "");
    const slug = `fb-${d}-${slugify(title).slice(0, 50).replace(/-+$/, "")}-${p.id.slice(-5)}`.replace(/-+/g, "-").replace(/-$/, "");
    const translations: Record<string, { title: string; excerpt: string; body: string }> = { vi: { title, excerpt: excerptVi, body: bodyVi } };
    if (en) translations.en = en;
    const { error } = await db.from("posts").insert({ slug, fb_id: p.id, published: true, published_at: p.created_time, category: "Tin tức", author: "ARON", cover, translations });
    if (error) console.error("fb-sync insert", error.message); else created.push(slug);
  }
  if (created.length || hidden.length) revalidatePath("/", "layout");
  return NextResponse.json({ checked: posts.length, created, hidden });
}
