-- Đồng bộ bài Facebook → Blog. Chạy trong SQL Editor (New query → dán → Run).
alter table public.posts add column if not exists fb_id text;
create unique index if not exists posts_fb_id_uq on public.posts (fb_id) where fb_id is not null;
