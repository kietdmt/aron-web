-- Hiệu ứng mùa lễ (Noel, Tết Dương lịch, Tết Nguyên đán) — Quản trị viên bật/tắt và đặt ngày.
-- Ai cũng đọc được (website cần biết hiệu ứng nào đang bật); chỉ Quản trị viên được sửa.
create table if not exists public.seasonal_fx (
  id text primary key check (id in ('noel','newyear','tet')),
  enabled boolean not null default false,
  start_date date not null,
  end_date date not null,
  intensity text not null default 'light' check (intensity in ('light','medium')),
  greeting_vi text not null default '',
  greeting_en text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid,
  check (end_date >= start_date)
);
alter table public.seasonal_fx enable row level security;
drop policy if exists seasonal_read on public.seasonal_fx;
create policy seasonal_read on public.seasonal_fx for select to anon, authenticated using (true);
drop policy if exists seasonal_admin_write on public.seasonal_fx;
create policy seasonal_admin_write on public.seasonal_fx for all to authenticated
  using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

insert into public.seasonal_fx (id, enabled, start_date, end_date, intensity, greeting_vi, greeting_en) values
  ('noel',    true, '2026-12-15', '2026-12-26', 'light', 'Giáng sinh an lành từ ARON', 'Merry Christmas from ARON'),
  ('newyear', true, '2026-12-30', '2027-01-02', 'light', 'Chúc mừng năm mới 2027', 'Happy New Year 2027'),
  ('tet',     true, '2027-01-30', '2027-02-14', 'light', 'Chúc mừng năm mới · An khang thịnh vượng', 'Happy Lunar New Year · Prosperity and peace')
on conflict (id) do nothing;
