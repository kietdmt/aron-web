import { requirePerm } from "@/lib/admin/auth";
import { FX_META, type FxId } from "@/lib/seasonal";
import EffectCard from "./EffectCard";

export const dynamic = "force-dynamic";
type Row = { id: FxId; enabled: boolean; start_date: string; end_date: string; intensity: "light" | "medium"; greeting_vi: string; greeting_en: string };
const IDS: FxId[] = ["noel", "newyear", "tet"];

export default async function Effects() {
  const ctx = await requirePerm("effects.manage");
  const { data, error } = await ctx.supabase.from("seasonal_fx").select("*");
  const rows = (data ?? []) as Row[];
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });
  return (
    <>
      <h1>Hiệu ứng mùa lễ</h1>
      <p className="muted">
        Lớp hiệu ứng nhẹ trên toàn website trong dịp lễ. Hiệu ứng chỉ hiện trong khoảng ngày bạn đặt, hết hạn tự tắt.
        Nếu nhiều hiệu ứng trùng ngày, ưu tiên: Tết Nguyên đán → Tết Dương lịch → Giáng sinh.
        Khách có nút tắt riêng; người bật chế độ giảm chuyển động chỉ thấy lời chúc. Bấm <b>Xem thử</b> để xem ngay, kể cả khi chưa bật.
      </p>
      {error && <p role="alert" className="note err">Chưa có bảng cấu hình. Hãy chạy file supabase/migrations/0007_seasonal.sql trong Supabase → SQL Editor.</p>}
      <div className="two-col">
        {IDS.map((id) => {
          const r = rows.find((x) => x.id === id);
          const enabled = r?.enabled ?? false;
          const start = r?.start_date ?? today, end = r?.end_date ?? today;
          const status = !enabled ? "off" : today < start ? "soon" : today > end ? "past" : "on";
          return (
            <EffectCard key={id} id={id} title={FX_META[id].title} desc={FX_META[id].desc} enabled={enabled} start={start} end={end}
              intensity={r?.intensity ?? "light"} greetingVi={r?.greeting_vi ?? ""} greetingEn={r?.greeting_en ?? ""} status={status} />
          );
        })}
      </div>
    </>
  );
}
