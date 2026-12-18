"use server";
import { revalidatePath } from "next/cache";
import { audit, tryPerm } from "@/lib/admin/auth";

export type EState = { ok?: string; error?: string };
const IDS = ["noel", "newyear", "tet"] as const;
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const clean = (v: FormDataEntryValue | null) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, 120);

export async function saveEffect(_p: EState | null, fd: FormData): Promise<EState> {
  const ctx = await tryPerm("effects.manage");
  if (!ctx) return { error: "Bạn không có quyền thực hiện thao tác này." };
  const id = String(fd.get("id") ?? "");
  if (!(IDS as readonly string[]).includes(id)) return { error: "Hiệu ứng không hợp lệ." };
  const start = String(fd.get("start") ?? ""), end = String(fd.get("end") ?? "");
  if (!isDate(start) || !isDate(end)) return { error: "Hãy chọn ngày bắt đầu và ngày kết thúc." };
  if (end < start) return { error: "Ngày kết thúc phải sau hoặc bằng ngày bắt đầu." };
  const row = {
    id, enabled: fd.get("enabled") === "on", start_date: start, end_date: end,
    intensity: fd.get("intensity") === "medium" ? "medium" : "light",
    greeting_vi: clean(fd.get("greeting_vi")), greeting_en: clean(fd.get("greeting_en")),
    updated_at: new Date().toISOString(), updated_by: ctx.userId,
  };
  const { error } = await ctx.supabase.from("seasonal_fx").upsert(row);
  if (error) return { error: "Không lưu được. Hãy chắc chắn đã chạy file 0007_seasonal.sql trong Supabase." };
  await audit(ctx, "effects.save", "seasonal_fx", id, { enabled: row.enabled, start, end, intensity: row.intensity });
  revalidatePath("/", "layout");
  revalidatePath("/admin/effects");
  return { ok: row.enabled ? `Đã lưu. Hiệu ứng sẽ hiện từ ${start.split("-").reverse().join("/")} đến hết ${end.split("-").reverse().join("/")}.` : "Đã lưu. Hiệu ứng đang tắt." };
}
