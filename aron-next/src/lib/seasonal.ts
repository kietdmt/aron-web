import "server-only";
import { createPublicClient, hasSupabase } from "./supabase/server";

/** Hiệu ứng mùa lễ do admin bật/tắt (bảng seasonal_fx). Trang web chọn hiệu ứng theo ngày hiện tại ở phía trình duyệt. */
export type FxId = "noel" | "newyear" | "tet";
export type FxConfig = { id: FxId; start: string; end: string; intensity: "light" | "medium"; greeting: { vi: string; en: string } };

export const FX_META: Record<FxId, { title: string; desc: string }> = {
  noel: { title: "Giáng sinh (Noel)", desc: "Tuyết rơi nhẹ và dây đèn nhỏ dưới thanh menu." },
  newyear: { title: "Tết Dương lịch", desc: "Pháo hoa nổ một lần khi khách vào trang (mỗi phiên), kèm lời chúc." },
  tet: { title: "Tết Nguyên đán", desc: "Hoa mai, hoa đào rơi nhẹ, kèm lời chúc song ngữ." },
};
export const FX_ORDER: FxId[] = ["tet", "newyear", "noel"]; // ưu tiên khi trùng ngày

export async function getSeasonalFx(): Promise<FxConfig[]> {
  if (!hasSupabase()) return [];
  try {
    const db = createPublicClient();
    const { data, error } = await db.from("seasonal_fx").select("id,enabled,start_date,end_date,intensity,greeting_vi,greeting_en").eq("enabled", true);
    if (error || !data) return [];
    return data.map((r) => ({
      id: r.id as FxId, start: r.start_date as string, end: r.end_date as string,
      intensity: r.intensity === "medium" ? "medium" : "light",
      greeting: { vi: r.greeting_vi as string, en: r.greeting_en as string },
    }));
  } catch {
    return [];
  }
}
