"use client";
import { useActionState } from "react";
import { saveEffect, type EState } from "../../effects-actions";

type Props = {
  id: "noel" | "newyear" | "tet"; title: string; desc: string; enabled: boolean; start: string; end: string;
  intensity: "light" | "medium"; greetingVi: string; greetingEn: string; status: "on" | "soon" | "past" | "off";
};
const STATUS = { on: ["Đang hiện trên web", "ok"], soon: ["Đã hẹn ngày", "info"], past: ["Đã qua ngày", "muted"], off: ["Đang tắt", "muted"] } as const;

export default function EffectCard(p: Props) {
  const [s, save, pending] = useActionState<EState | null, FormData>(saveEffect, null);
  const [label, tone] = STATUS[p.status];
  return (
    <div className="card form">
      <h3 style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
        {p.title} <span className={`note ${tone}`} style={{ margin: 0, padding: "2px 10px", fontSize: ".78rem" }}>{label}</span>
      </h3>
      <p className="muted" style={{ marginTop: 0 }}>{p.desc}</p>
      <form action={save} className="form">
        <input type="hidden" name="id" value={p.id} />
        <label className="fe-row fe-check"><input type="checkbox" name="enabled" defaultChecked={p.enabled} /><span>Bật hiệu ứng này</span></label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label className="fe-row"><span>Từ ngày</span><input type="date" name="start" defaultValue={p.start} required /></label>
          <label className="fe-row"><span>Đến hết ngày</span><input type="date" name="end" defaultValue={p.end} required /></label>
        </div>
        <label className="fe-row"><span>Mức độ</span>
          <select name="intensity" defaultValue={p.intensity}>
            <option value="light">Nhẹ (khuyên dùng)</option>
            <option value="medium">Vừa</option>
          </select>
        </label>
        <label className="fe-row"><span>Lời chúc (Tiếng Việt)</span><input name="greeting_vi" defaultValue={p.greetingVi} maxLength={120} /></label>
        <label className="fe-row"><span>Lời chúc (English)</span><input name="greeting_en" defaultValue={p.greetingEn} maxLength={120} /></label>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn btn-sm" disabled={pending}>Lưu</button>
          <a className="btn btn-sm btn-outline" href={`/vi/?fx=${p.id}`} target="_blank" rel="noopener">Xem thử ↗</a>
        </div>
        {s?.error && <p role="alert" className="note err">{s.error}</p>}
        {s?.ok && <p role="status" className="note ok">{s.ok}</p>}
      </form>
    </div>
  );
}
